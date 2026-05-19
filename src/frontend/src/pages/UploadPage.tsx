import { ExternalBlob } from "@/backend";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { useCallerProfile, useUploadVideo } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Film,
  Loader2,
  Play,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";

const MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB

/**
 * Robust file-to-bytes reader that works on Android Chrome with content:// URIs.
 * Tries File.arrayBuffer() first; falls back to FileReader.readAsArrayBuffer()
 * if the result is missing or empty.
 */
async function readFileAsBytes(file: File): Promise<Uint8Array<ArrayBuffer>> {
  // Size guard up front
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(
      `File is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Maximum allowed size is 100 MB.`,
    );
  }

  // Type guard
  if (!file.type.startsWith("video/") && file.type !== "") {
    throw new Error("Only video files are supported.");
  }

  // Attempt 1: modern API
  try {
    const buf = await file.arrayBuffer();
    if (buf.byteLength > 0) {
      return new Uint8Array(buf) as Uint8Array<ArrayBuffer>;
    }
  } catch {
    // Fall through to FileReader fallback
  }

  // Attempt 2: FileReader fallback (works with Android content:// URIs)
  return new Promise<Uint8Array<ArrayBuffer>>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (result instanceof ArrayBuffer && result.byteLength > 0) {
        resolve(new Uint8Array(result) as Uint8Array<ArrayBuffer>);
      } else {
        reject(
          new Error(
            "Could not read the video file. Please try selecting it again.",
          ),
        );
      }
    };
    reader.onerror = () => {
      reject(
        new Error(
          "Failed to read the video file. Please try a different file or format.",
        ),
      );
    };
    reader.readAsArrayBuffer(file);
  });
}

type UploadState = "idle" | "uploading" | "success" | "error";

const MAX_DURATION_SECONDS = 60;

export default function UploadPage() {
  const { loginStatus, login } = useAuth();
  const navigate = useNavigate();
  const { isLoading: profileLoading } = useCallerProfile();
  const uploadVideo = useUploadVideo();

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [durationError, setDurationError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [progress, setProgress] = useState(0);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // ─── Auth state ───────────────────────────────────────────────────────────
  const isLoggedIn = loginStatus === "success";
  const showAuthPrompt = !profileLoading && !isLoggedIn;

  // ─── File validation ───────────────────────────────────────────────────────
  const validateAndSetFile = useCallback((f: File) => {
    setDurationError(null);
    setErrorMessage(null);
    setUploadState("idle");
    setProgress(0);

    if (!f.type.startsWith("video/")) {
      setDurationError("Please select a video file.");
      return;
    }

    const url = URL.createObjectURL(f);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      if (video.duration > MAX_DURATION_SECONDS) {
        setDurationError(
          `Video is ${Math.round(video.duration)}s — must be ${MAX_DURATION_SECONDS}s or less.`,
        );
        return;
      }
      setFile(f);
      setPreviewUrl(URL.createObjectURL(f));
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      setDurationError("Could not read video. Please try another file.");
    };
    video.src = url;
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) validateAndSetFile(f);
    e.target.value = "";
  };

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const f = e.dataTransfer.files?.[0];
      if (f) validateAndSetFile(f);
    },
    [validateAndSetFile],
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  // ─── Cancel / Reset ─────────────────────────────────────────────────────────
  const handleCancel = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl(null);
    setTitle("");
    setDescription("");
    setDurationError(null);
    setErrorMessage(null);
    setProgress(0);
    setUploadState("idle");
  };

  // ─── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title.trim() || uploadState === "uploading") return;

    setUploadState("uploading");
    setProgress(0);
    setErrorMessage(null);

    try {
      // Robust read — handles Android content:// URIs and WebView quirks
      let bytes: Uint8Array<ArrayBuffer>;
      try {
        bytes = await readFileAsBytes(file);
      } catch (readErr) {
        throw new Error(
          readErr instanceof Error
            ? readErr.message
            : "Could not read the video file. Please try selecting it again.",
        );
      }

      if (bytes.byteLength === 0) {
        throw new Error(
          "Could not read the video file. Please try selecting it again.",
        );
      }

      // Create the blob with progress tracking.
      // The ExternalBlob is uploaded when passed to the backend actor.
      // The backend derives the permanent URL from the blob hash — we pass empty string.
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setProgress(Math.round(pct));
      });

      // Get video duration for metadata
      const duration = videoRef.current?.duration ?? 0;

      await uploadVideo.mutateAsync({
        title: title.trim(),
        description: description.trim(),
        duration: BigInt(Math.round(duration)),
        videoBlob: blob,
        thumbnailBlob: undefined,
        videoUrl: "",
      });

      setProgress(100);
      setUploadState("success");
    } catch (err) {
      setUploadState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Upload failed. Please try again.",
      );
    }
  };

  // ─── Auth prompt ─────────────────────────────────────────────────────────────
  if (showAuthPrompt) {
    return (
      <Layout
        header={
          <div className="px-4 py-3">
            <h1 className="text-lg font-display font-bold">Upload Video</h1>
          </div>
        }
      >
        <div
          data-ocid="upload.auth_prompt"
          className="flex-1 flex flex-col items-center justify-center px-6 gap-6 text-center"
        >
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center neon-glow-pink">
            <Film className="w-10 h-10 text-white" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-display font-bold">
              Sign in to upload
            </h2>
            <p className="text-muted-foreground">
              Create your account to start sharing short videos with the world.
            </p>
          </div>
          <Button
            data-ocid="upload.login_button"
            className="gradient-primary text-white font-semibold px-8 py-3 h-auto rounded-full neon-glow-pink w-full max-w-xs"
            onClick={login}
            type="button"
          >
            Sign in with Internet Identity
          </Button>
        </div>
      </Layout>
    );
  }

  // ─── Success state ───────────────────────────────────────────────────────────
  if (uploadState === "success") {
    return (
      <Layout
        header={
          <div className="px-4 py-3">
            <h1 className="text-lg font-display font-bold">Upload Video</h1>
          </div>
        }
      >
        <motion.div
          data-ocid="upload.success_state"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col items-center justify-center px-6 gap-6 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: 0.1,
            }}
            className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center neon-glow-cyan"
          >
            <CheckCircle2 className="w-12 h-12 text-accent" />
          </motion.div>
          <div className="space-y-2">
            <h2 className="text-2xl font-display font-bold gradient-text-primary">
              Video uploaded!
            </h2>
            <p className="text-muted-foreground">
              Your video is live and ready to be discovered.
            </p>
          </div>
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button
              data-ocid="upload.view_feed_button"
              className="gradient-primary text-white font-semibold h-12 rounded-full neon-glow-pink"
              onClick={() => navigate({ to: "/" })}
              type="button"
            >
              View Feed
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              data-ocid="upload.upload_another_button"
              variant="outline"
              className="h-12 rounded-full border-border/50"
              onClick={handleCancel}
              type="button"
            >
              Upload Another
            </Button>
          </div>
        </motion.div>
      </Layout>
    );
  }

  return (
    <Layout
      header={
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-display font-bold">Upload Video</h1>
          {file && (
            <Button
              data-ocid="upload.cancel_button"
              variant="ghost"
              size="sm"
              className="text-muted-foreground h-8 px-3"
              onClick={handleCancel}
              type="button"
            >
              <X className="w-4 h-4 mr-1" />
              Cancel
            </Button>
          )}
        </div>
      }
    >
      <form
        data-ocid="upload.form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 px-4 py-4"
      >
        {/* ── Drop Zone / Preview ─────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="dropzone"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              data-ocid="upload.dropzone"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed cursor-pointer transition-smooth min-h-[220px] ${
                isDragging
                  ? "border-primary bg-primary/10 neon-glow-pink scale-[1.01]"
                  : "border-border/60 hover:border-primary/50 hover:bg-card/60"
              }`}
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-smooth ${
                  isDragging ? "gradient-primary" : "bg-muted"
                }`}
              >
                <Upload
                  className={`w-8 h-8 ${
                    isDragging ? "text-white" : "text-muted-foreground"
                  }`}
                />
              </div>
              <div className="text-center px-4">
                <p className="font-semibold text-foreground">
                  {isDragging ? "Drop to add video" : "Tap or drag to upload"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  MP4, MOV, WebM · Max 60 seconds
                </p>
              </div>
              <Button
                type="button"
                data-ocid="upload.select_file_button"
                size="sm"
                className="gradient-primary text-white rounded-full px-6 pointer-events-none"
              >
                Choose File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                className="sr-only"
                onChange={handleFileChange}
                data-ocid="upload.file_input"
              />
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative rounded-2xl overflow-hidden bg-card border border-border/50"
            >
              <video
                ref={videoRef}
                src={previewUrl ?? undefined}
                controls
                playsInline
                className="w-full max-h-[280px] object-contain bg-black"
                data-ocid="upload.video_preview"
              >
                <track kind="captions" />
              </video>
              <div className="absolute top-2 left-2">
                <span className="glass text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                  <Play className="w-3 h-3 text-accent" />
                  {file.name.length > 28
                    ? `${file.name.slice(0, 28)}…`
                    : file.name}
                </span>
              </div>
              <button
                type="button"
                data-ocid="upload.remove_video_button"
                onClick={handleCancel}
                className="absolute top-2 right-2 w-8 h-8 glass rounded-full flex items-center justify-center hover:bg-destructive/20 transition-smooth"
                aria-label="Remove video"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Duration / type error ─────────────────────────────────── */}
        <AnimatePresence>
          {durationError && (
            <motion.div
              data-ocid="upload.duration_error"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-start gap-2 rounded-xl bg-destructive/10 border border-destructive/30 px-4 py-3 text-sm text-destructive-foreground"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-destructive" />
              <span>{durationError}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Form fields ───────────────────────────────────────────── */}
        <AnimatePresence>
          {file && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="video-title" className="text-sm font-medium">
                  Title
                  <span className="text-destructive ml-0.5">*</span>
                </Label>
                <Input
                  id="video-title"
                  data-ocid="upload.title_input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Give your video a catchy title..."
                  maxLength={100}
                  required
                  className="h-11 bg-card border-border/60 focus:border-primary rounded-xl"
                />
                <p className="text-xs text-muted-foreground text-right">
                  {title.length}/100
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="video-description"
                  className="text-sm font-medium"
                >
                  Description
                  <span className="text-muted-foreground text-xs ml-1">
                    (optional)
                  </span>
                </Label>
                <Textarea
                  id="video-description"
                  data-ocid="upload.description_textarea"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your video, add hashtags..."
                  maxLength={500}
                  rows={3}
                  className="bg-card border-border/60 focus:border-primary rounded-xl resize-none"
                />
                <p className="text-xs text-muted-foreground text-right">
                  {description.length}/500
                </p>
              </div>

              {/* ── Progress bar ──────────────────────────────────────── */}
              <AnimatePresence>
                {uploadState === "uploading" && (
                  <motion.div
                    data-ocid="upload.progress_bar"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-muted-foreground">Uploading…</span>
                      <span className="gradient-text-primary">{progress}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full gradient-primary rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear", duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Error banner ──────────────────────────────────────── */}
              <AnimatePresence>
                {uploadState === "error" && errorMessage && (
                  <motion.div
                    data-ocid="upload.error_state"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-start gap-2 rounded-xl bg-destructive/10 border border-destructive/30 px-4 py-3 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-destructive" />
                    <div className="flex-1 min-w-0">
                      <p className="text-destructive-foreground font-medium">
                        Upload failed
                      </p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {errorMessage}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-ocid="upload.retry_button"
                      onClick={() => {
                        setUploadState("idle");
                        setErrorMessage(null);
                        setProgress(0);
                      }}
                      className="text-xs text-primary font-semibold underline underline-offset-2 shrink-0"
                    >
                      Retry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Submit button ─────────────────────────────────────── */}
              <Button
                type="submit"
                data-ocid="upload.submit_button"
                disabled={!title.trim() || uploadState === "uploading"}
                className="gradient-primary text-white font-bold h-13 rounded-full neon-glow-pink disabled:opacity-50 disabled:cursor-not-allowed w-full text-base"
              >
                {uploadState === "uploading" ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Uploading {progress}%
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5 mr-2" />
                    Post Video
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </Layout>
  );
}

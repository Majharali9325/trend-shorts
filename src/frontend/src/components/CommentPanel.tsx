import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/hooks/useAuth";
import { useAddComment, useVideoComments } from "@/hooks/useBackend";
import type { VideoId } from "@/types";
import { Loader2, Send, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface CommentPanelProps {
  videoId: VideoId;
  open: boolean;
  onClose: () => void;
}

function timeAgo(ts: bigint): string {
  const secs = Number(BigInt(Date.now()) / 1000n - ts / 1_000_000n);
  if (secs < 60) return `${secs}s ago`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  return `${Math.floor(secs / 86400)}d ago`;
}

export function CommentPanel({ videoId, open, onClose }: CommentPanelProps) {
  const { identity } = useAuth();
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: commentsPage, isLoading } = useVideoComments(
    open ? videoId : undefined,
  );
  const addComment = useAddComment();

  const comments = commentsPage?.items ?? [];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    if (!identity) {
      toast.error("Sign in to comment");
      return;
    }
    addComment.mutate(
      { videoId, text: text.trim() },
      {
        onSuccess: () => setText(""),
        onError: () => toast.error("Failed to post comment"),
      },
    );
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        onKeyDown={(e) => e.key === "Enter" && onClose()}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        data-ocid="video.comment_panel"
        className={`fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl glass border-t border-border/40 transition-transform duration-400 ease-out ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ maxHeight: "70vh", display: "flex", flexDirection: "column" }}
      >
        {/* Handle + Header */}
        <div className="flex items-center justify-between px-4 pt-4 pb-3">
          <div className="w-10 h-1 rounded-full bg-border mx-auto absolute left-1/2 -translate-x-1/2 top-3" />
          <h3 className="text-base font-semibold text-foreground font-display">
            Comments
          </h3>
          <button
            type="button"
            onClick={onClose}
            data-ocid="video.comment_close_button"
            aria-label="Close comments"
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Comments list */}
        <ScrollArea className="flex-1 px-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-5 h-5 text-primary animate-spin" />
            </div>
          ) : comments.length === 0 ? (
            <div
              data-ocid="video.comment_empty_state"
              className="flex flex-col items-center justify-center py-10 gap-2"
            >
              <span className="text-3xl">💬</span>
              <p className="text-muted-foreground text-sm">No comments yet</p>
              <p className="text-muted-foreground/60 text-xs">
                Be the first to comment!
              </p>
            </div>
          ) : (
            <ul className="space-y-4 pb-4">
              {comments.map((comment, i) => (
                <li
                  key={comment.authorId.toString() + String(i)}
                  data-ocid={`video.comment_item.${i + 1}`}
                  className="flex gap-3"
                >
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarFallback className="bg-secondary text-xs gradient-primary text-white">
                      {comment.authorId.toString().slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-foreground truncate">
                        {comment.authorId.toString().slice(0, 8)}
                      </span>
                      <span className="text-xs text-muted-foreground shrink-0">
                        {timeAgo(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/90 mt-0.5 break-words">
                      {comment.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-3 border-t border-border/40 safe-area-bottom"
        >
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment…"
            maxLength={500}
            data-ocid="video.comment_input"
            className="flex-1 min-w-0 bg-muted/50 border border-input rounded-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
          />
          <button
            type="submit"
            disabled={!text.trim() || addComment.isPending}
            data-ocid="video.comment_submit_button"
            aria-label="Post comment"
            className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center shrink-0 transition-smooth hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100"
          >
            {addComment.isPending ? (
              <Loader2 className="w-4 h-4 text-white animate-spin" />
            ) : (
              <Send className="w-4 h-4 text-white" />
            )}
          </button>
        </form>
      </div>
    </>
  );
}

import { createActor } from "@/backend";
import { ExternalBlob } from "@/backend";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor_, useSaveProfile } from "@/hooks/useBackend";
import type { UserProfileView } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { Camera, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfileView;
}

export function EditProfileModal({
  isOpen,
  onClose,
  profile,
}: EditProfileModalProps) {
  const { actor } = useActor(createActor);
  const saveProfile = useSaveProfile();

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    profile.avatarBlob?.getDirectURL() ?? null,
  );
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setDisplayName(profile.displayName);
      setUsername(profile.username);
      setBio(profile.bio);
      setAvatarPreview(profile.avatarBlob?.getDirectURL() ?? null);
      setAvatarFile(null);
    }
  }, [isOpen, profile]);

  const initials = displayName ? displayName.slice(0, 2).toUpperCase() : "U";

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  };

  const handleSave = async () => {
    if (!displayName.trim() || !username.trim()) {
      toast.error("Display name and username are required.");
      return;
    }
    try {
      // Upload avatar if changed
      if (avatarFile && actor) {
        setIsUploadingAvatar(true);
        const bytes = new Uint8Array(await avatarFile.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes);
        await actor.saveCallerAvatar(blob);
        setIsUploadingAvatar(false);
      }
      await saveProfile.mutateAsync({ displayName, username, bio });
      toast.success("Profile updated!");
      onClose();
    } catch (_err) {
      setIsUploadingAvatar(false);
      toast.error("Failed to save profile. Try again.");
    }
  };

  const isSaving = isUploadingAvatar || saveProfile.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="glass border-border/60 sm:max-w-sm w-[92vw] rounded-2xl"
        data-ocid="edit-profile.dialog"
      >
        <DialogHeader>
          <DialogTitle className="gradient-text-primary text-lg font-bold">
            Edit Profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          {/* Avatar picker */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <Avatar className="w-20 h-20 ring-2 ring-primary/40">
                {avatarPreview && (
                  <AvatarImage src={avatarPreview} alt={displayName} />
                )}
                <AvatarFallback className="gradient-primary text-white font-bold text-xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full gradient-primary flex items-center justify-center shadow-lg transition-smooth hover:scale-110"
                data-ocid="edit-profile.upload_button"
                aria-label="Change avatar"
              >
                <Camera className="w-3.5 h-3.5 text-white" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
                data-ocid="edit-profile.avatar_input"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Tap camera to change photo
            </p>
          </div>

          {/* Fields */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label
                htmlFor="edit-display-name"
                className="text-sm font-medium"
              >
                Display Name
              </Label>
              <Input
                id="edit-display-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your display name"
                className="bg-muted/50 border-border/50"
                maxLength={50}
                data-ocid="edit-profile.display_name_input"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-username" className="text-sm font-medium">
                Username
              </Label>
              <Input
                id="edit-username"
                value={username}
                onChange={(e) => setUsername(e.target.value.replace(/\s/g, ""))}
                placeholder="@username"
                className="bg-muted/50 border-border/50"
                maxLength={30}
                data-ocid="edit-profile.username_input"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-bio" className="text-sm font-medium">
                Bio
              </Label>
              <Textarea
                id="edit-bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell the world about yourself..."
                className="bg-muted/50 border-border/50 resize-none min-h-[80px]"
                maxLength={150}
                data-ocid="edit-profile.bio_textarea"
              />
              <p className="text-xs text-muted-foreground text-right">
                {bio.length}/150
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              type="button"
              variant="ghost"
              className="flex-1"
              onClick={onClose}
              disabled={isSaving}
              data-ocid="edit-profile.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 gradient-primary border-0 text-white font-semibold"
              data-ocid="edit-profile.save_button"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

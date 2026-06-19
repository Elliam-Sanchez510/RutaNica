"use client";

import { ChangeEvent, useRef, useState } from "react";
import { Camera, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { updateAdminProfileImage, updateUserProfileImage } from "@/app/[locale]/admin/actions/updateProfileImage";
import { uploadImage } from "@/lib/supabase/storage";

export function ProfileImageSettingsCard({
  title,
  description,
  folder,
  initialImage,
  name,
  accentClassName,
  profileType,
}: {
  title: string;
  description: string;
  folder: string;
  initialImage?: string | null;
  name: string;
  accentClassName: string;
  profileType: "user" | "admin";
}) {
  const [image, setImage] = useState(initialImage || "");
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setUploading(true);

    try {
      const uploaded = await uploadImage(file, folder);

      if (!uploaded.success || !uploaded.url) {
        throw new Error(uploaded.error || "No se pudo subir la imagen.");
      }

      const updated = profileType === "admin"
        ? await updateAdminProfileImage(uploaded.url)
        : await updateUserProfileImage(uploaded.url);

      setImage(updated.image || "");
      toast.success("Foto de perfil actualizada.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al actualizar la imagen.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  return (
    <Card className="overflow-hidden border-none shadow-xl bg-white dark:bg-zinc-900 dark:border dark:border-zinc-800">
      <CardHeader>
        <CardTitle className="text-2xl font-black text-slate-900 dark:text-white">{title}</CardTitle>
        <CardDescription className="font-medium text-slate-500 dark:text-slate-400">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 py-2 sm:py-4">
        <div className="relative">
          <Avatar className="h-32 w-32 border-4 border-white dark:border-zinc-800 shadow-xl ring-2 ring-slate-100 dark:ring-zinc-800">
            <AvatarImage src={image || undefined} alt={name} />
            <AvatarFallback className={`${accentClassName} text-white text-3xl font-black`}>
              {name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
            disabled={uploading}
          />

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="absolute bottom-0 right-0 rounded-full border border-slate-100 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-2.5 text-slate-600 dark:text-slate-300 shadow-lg transition-all hover:scale-105 hover:text-blue-600 dark:hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Camera className="h-4 w-4" />
          </button>

          {uploading ? (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-900/45 text-white">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : null}
        </div>

        <div className="text-center space-y-2">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Sube una foto para identificar tu cuenta en la plataforma.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500">Formatos: JPG, PNG o WebP. Maximo 5MB.</p>
        </div>

        <Button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className={`rounded-xl px-6 font-bold text-white ${accentClassName} hover:opacity-95`}
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Subiendo...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" /> Cambiar foto
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}

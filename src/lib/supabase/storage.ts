export type UploadImageResult = {
  success: boolean;
  url?: string;
  path?: string;
  error?: string;
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export async function uploadImage(
  file: File,
  folder = ""
): Promise<UploadImageResult> {
  try {
    if (!file.type.startsWith("image/")) {
      return { success: false, error: "Solo se permiten imagenes." };
    }

    if (file.size > MAX_IMAGE_SIZE) {
      return { success: false, error: "La imagen no puede superar 5MB." };
    }

    const formData = new FormData();
    formData.append("file", file);

    if (folder) {
      formData.append("folder", folder);
    }

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const result = (await response.json()) as UploadImageResult;

    if (!response.ok || !result.success) {
      return {
        success: false,
        error: result.error || "No se pudo subir la imagen.",
      };
    }

    return result;
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Error desconocido",
    };
  }
}

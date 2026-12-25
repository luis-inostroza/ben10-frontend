import { z } from "zod";

export const MAX_ALIEN_IMAGE_SIZE = 5 * 1024 * 1024;

const acceptedImageTypes = new Set(["image/png", "image/jpeg", "image/webp"]);

export const alienSchema = z.object({
  name: z.object({
    originalName: z
      .string()
      .trim()
      .min(1, "Escribe el nombre original.")
      .max(100, "El nombre original no puede superar los 100 caracteres."),
    latinSpanishName: z
      .string()
      .trim()
      .min(1, "Escribe el nombre en español latino.")
      .max(100, "El nombre en español latino no puede superar los 100 caracteres."),
  }),
  description: z
    .string()
    .trim()
    .min(1, "Escribe una descripción.")
    .max(1000, "La descripción no puede superar los 1000 caracteres."),
  species: z
    .string()
    .trim()
    .min(1, "Escribe la especie.")
    .max(100, "La especie no puede superar los 100 caracteres."),
  category: z
    .string()
    .trim()
    .min(1, "Escribe la categoría.")
    .max(100, "La categoría no puede superar los 100 caracteres."),
});

export type AlienData = z.infer<typeof alienSchema>;

export function validateAlienImage(file: File): string | null {
  if (!acceptedImageTypes.has(file.type)) {
    return "Usa una imagen PNG, JPG o WEBP.";
  }

  if (file.size > MAX_ALIEN_IMAGE_SIZE) {
    return "La imagen no puede superar los 5 MB.";
  }

  return null;
}

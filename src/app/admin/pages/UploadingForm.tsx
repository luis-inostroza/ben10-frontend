import { zodResolver } from "@hookform/resolvers/zod";
import {
  ImagePlus,
  LoaderCircle,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { alienSchema, validateAlienImage, type AlienData } from "../lib/character.validation";
import { cn } from "../lib/utils";

interface AlienFormProps {
  onSubmit: (data: AlienData, image: File) => void | Promise<void>;
  //TODO up is original one
  // onSubmit: (data: AlienData, image: string) => void | Promise<void>;
}

const defaultValues: AlienData = {
  name: {
    originalName: "",
    latinSpanishName: "",
  },
  description: "",
  species: "",
  category: "",
};

const inputStyles =
  "h-11 rounded-xl border-input bg-background/25 px-4 shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-2";

export function UploadingForm({ onSubmit }: AlienFormProps) {
  const form = useForm<AlienData>({
    resolver: zodResolver(alienSchema),
    defaultValues,
    mode: "onBlur",
  });
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return undefined;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  function chooseImage(file: File | undefined) {
    if (!file) return;

    const error = validateAlienImage(file);
    if (error) {
      setImageError(error);
      return;
    }

    setImageError(null);
    setSubmitError(null);
    setImageFile(file);
  }

  function clearImage() {
    setImageFile(null);
    setImageError(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }

  function resetForm() {
    form.reset();
    clearImage();
    setSubmitError(null);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    chooseImage(event.dataTransfer.files[0]);
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.handleSubmit(submitForm, showImageError)(event).catch(() => {
      setSubmitError("No se pudo validar el formulario. Inténtalo de nuevo.");
    });
  }

  function showImageError() {
    if (!imageFile) {
      setImageError("Agrega una imagen del alien.");
    }
  }

  async function submitForm(values: AlienData) {
    if (!imageFile) {
      setImageError("Agrega una imagen del alien.");
      return;
    }

    setSubmitError(null);

    try {
      await onSubmit(values, imageFile);
      resetForm();
    } catch {
      setSubmitError("No se pudo preparar el registro. Inténtalo de nuevo.");
    }
  }

  return (
    <Card className="glass relative overflow-hidden rounded-3xl shadow-2xl">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent opacity-60"
      />
      <CardHeader className="space-y-0 border-b border-border/70 px-6 py-7 sm:px-8">
        <p className="mb-3 text-[10px] font-medium tracking-[0.2em] text-primary">NUEVA FICHA</p>
        <CardTitle className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          Datos del alien<span className="text-primary">.</span>
        </CardTitle>
        <CardDescription className="mt-3 max-w-xl text-sm leading-relaxed">
          Completa la información principal y agrega una imagen para identificarlo.
        </CardDescription>
      </CardHeader>

      <Form {...form}>
        <form onSubmit={handleFormSubmit} noValidate>
          <CardContent className="grid gap-9 px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-10">
            <div className="min-w-0 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name.originalName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wide text-foreground/90">
                        Nombre original <span aria-hidden="true" className="text-primary">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input {...field} className={inputStyles} placeholder="Ej. Heatblast" autoComplete="off" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name.latinSpanishName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wide text-foreground/90">
                        Nombre en español latino <span aria-hidden="true" className="text-primary">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input {...field} className={inputStyles} placeholder="Ej. Fuego" autoComplete="off" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs tracking-wide text-foreground/90">
                      Descripción <span aria-hidden="true" className="text-primary">*</span>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        className="min-h-36 resize-none rounded-xl border-input bg-background/25 px-4 py-3 shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-2"
                        placeholder="Describe sus poderes, origen y características principales."
                      />
                    </FormControl>
                    <FormDescription className="text-right text-[11px]">
                      {field.value.length}/1000 caracteres
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="species"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wide text-foreground/90">
                        Especie <span aria-hidden="true" className="text-primary">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input {...field} className={inputStyles} placeholder="Ej. Pyronite" autoComplete="off" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs tracking-wide text-foreground/90">
                        Categoría <span aria-hidden="true" className="text-primary">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className={inputStyles}
                          placeholder="Ej. Omnitrix original"
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="min-w-0">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h3 className="text-xs font-medium tracking-wide text-foreground/90">
                  Imagen del alien <span aria-hidden="true" className="text-primary">*</span>
                </h3>
                <span className="text-[10px] tracking-wide text-muted-foreground">MÁX. 5 MB</span>
              </div>
              <div
                className={cn(
                  "overflow-hidden rounded-2xl border border-dashed transition-colors",
                  isDragging ? "border-primary bg-primary/10" : "border-input bg-background/20",
                  imageError && "border-destructive",
                )}
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  aria-label="Seleccionar imagen del alien"
                  className="sr-only"
                  tabIndex={-1}
                  onChange={(event) => {
                    chooseImage(event.target.files?.[0]);
                    event.target.value = "";
                  }}
                />
                {previewUrl && imageFile ? (
                  <div>
                    <div className="flex min-h-64 items-center justify-center p-4">
                      <img
                        src={previewUrl}
                        alt={`Vista previa de ${imageFile.name}`}
                        className="max-h-64 w-full rounded-xl object-contain"
                      />
                    </div>
                    <div className="border-t border-border/70 bg-background/20 p-4">
                      <p className="truncate text-xs text-muted-foreground" title={imageFile.name}>
                        {imageFile.name}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="rounded-lg bg-background/25"
                          onClick={() => imageInputRef.current?.click()}
                        >
                          Cambiar imagen
                        </Button>
                        <Button type="button" variant="ghost" size="sm" className="rounded-lg" onClick={clearImage}>
                          <Trash2 aria-hidden="true" /> Quitar
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="flex min-h-72 w-full cursor-pointer flex-col items-center justify-center gap-5 p-6 text-center focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    onClick={() => imageInputRef.current?.click()}
                  >
                    <span className="flex size-16 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                      <ImagePlus aria-hidden="true" className="size-7" strokeWidth={1.5} />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-foreground">Arrastra tu imagen aquí</span>
                      <span className="mt-1.5 block text-xs text-muted-foreground">o haz clic para seleccionarla</span>
                    </span>
                    <span className="text-[10px] tracking-[0.12em] text-muted-foreground/70">PNG, JPG O WEBP</span>
                  </button>
                )}
              </div>
              {imageError && (
                <p role="alert" className="mt-2 text-xs font-medium text-destructive">
                  {imageError}
                </p>
              )}
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground/80">
                Elige una imagen nítida y centrada para que la ficha sea fácil de reconocer.
              </p>
            </div>
          </CardContent>

          <CardFooter className="flex-col-reverse gap-4 border-t border-border/70 bg-background/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-primary" />
              Todos los campos son obligatorios
            </p>
            <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row">
              <Button type="button" variant="ghost" className="h-11 rounded-xl" onClick={resetForm}>
                <RotateCcw aria-hidden="true" /> Limpiar
              </Button>
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="h-11 rounded-xl px-5 font-semibold"
              >
                {form.formState.isSubmitting ? (
                  <LoaderCircle aria-hidden="true" className="animate-spin" />
                ) : (
                  <Plus aria-hidden="true" />
                )}
                Agregar alien
              </Button>
            </div>
          </CardFooter>
          {submitError && (
            <p role="alert" className="border-t border-destructive/30 px-6 py-3 text-xs text-destructive sm:px-8">
              {submitError}
            </p>
          )}
        </form>
      </Form>
    </Card>
  );
}

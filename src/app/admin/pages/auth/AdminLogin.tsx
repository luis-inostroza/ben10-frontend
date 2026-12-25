import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, UserRound } from "lucide-react";
import { useState, 
  // type SubmitEvent 
} from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../components/ui/form";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  username: z.string().trim().min(1, "Ingresa tu usuario."),
  password: z.string().min(1, "Ingresa tu contraseña."),
});

export type AdminLoginData = z.infer<typeof loginSchema>;

// interface AdminLoginProps {
//   /** Debe verificar las credenciales antes de permitir el acceso. */
//   onSubmit: (credentials: AdminLoginData) => void | Promise<void>;
// }

export function AdminLogin(
  // { onSubmit }: AdminLoginProps
) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitError] = useState<string | null>(null);
  const form = useForm<AdminLoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  // async function submitCredentials(credentials: AdminLoginData) {
  //   setSubmitError(null);
  //   try {
  //     await onSubmit(credentials);
  //     form.resetField("password");
  //   } catch {
  //     setSubmitError("No se pudo iniciar sesión. Comprueba tus credenciales y que el servicio de acceso esté conectado.");
  //   }
  // }

  // function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
  //   event.preventDefault();
  //   setSubmitError(null);
  //   form.handleSubmit(submitCredentials)(event).catch(() => {
  //     setSubmitError("No se pudo validar el formulario. Inténtalo de nuevo.");
  //   });
  // }

  return (
    <Card className="glass relative w-full max-w-md gap-0 overflow-hidden rounded-3xl py-0 shadow-2xl">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent" />
      <CardHeader className="items-center px-7 pb-8 pt-9 text-center sm:px-9">
        <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-lg shadow-primary/10">
          <LockKeyhole aria-hidden="true" className="size-7" strokeWidth={1.5} />
        </div>
        <p className="mb-3 text-[10px] font-medium tracking-[0.24em] text-primary">OMNITRIX / ADMIN</p>
        <CardTitle className="font-display text-2xl font-semibold tracking-tight text-foreground">
          <h1>Acceso administrador<span className="text-primary">.</span></h1>
        </CardTitle>
        <CardDescription className="mt-3 text-sm leading-relaxed">
          Inicia sesión para gestionar el catálogo y agregar nuevos aliens.
        </CardDescription>
      </CardHeader>

      <Form {...form}>
        <form 
        // onSubmit={handleSubmit}
         noValidate aria-label="Acceso de administrador">
          <CardContent className="space-y-5 px-7 pb-8 sm:px-9">
            <FormField control={form.control} name="username" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs tracking-wide">Usuario</FormLabel>
                <div className="relative">
                  <UserRound aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <FormControl>
                    <Input {...field} autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Tu usuario" disabled={form.formState.isSubmitting} className="h-12 rounded-xl border-input bg-background/30 pl-11 shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-2" />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="password" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs tracking-wide">Contraseña</FormLabel>
                <div className="relative">
                  <LockKeyhole aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <FormControl>
                    <Input {...field} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Tu contraseña" disabled={form.formState.isSubmitting} className="h-12 rounded-xl border-input bg-background/30 pl-11 pr-12 shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-2" />
                  </FormControl>
                  <Button type="button" variant="ghost" size="icon" aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} className="absolute right-1 top-1/2 size-10 -translate-y-1/2 rounded-lg text-muted-foreground transition-none">
                    {showPassword ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )} />
            {submitError && <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs leading-relaxed text-destructive">{submitError}</p>}
            <Button type="submit" disabled={form.formState.isSubmitting} className="mt-2 h-12 w-full rounded-xl font-semibold shadow-lg shadow-primary/10">
              {form.formState.isSubmitting ? <><LoaderCircle aria-hidden="true" className="animate-spin" /> Verificando acceso…</> : <>Iniciar sesión <ArrowRight aria-hidden="true" className="size-4" /></>}
            </Button>
          </CardContent>
        </form>
      </Form>
      <CardFooter className="justify-center border-t border-border/70 bg-background/15 px-7 py-5">
        <p className="text-center text-[10px] tracking-[0.12em] text-muted-foreground">SOLO PARA ADMINISTRADORES</p>
      </CardFooter>
    </Card>
  );
}
"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUser } from "../../actions/usuarios/updateUser";
import { deleteUser } from "../../actions/usuarios/deleteUser";

interface UserActionsProps {
  user: {
    id: number;
    name: string | null;
    email: string;
    roleId: number;
  };
  roles: { id: number; roleName: string }[];
}

export function UserActions({ user, roles }: UserActionsProps) {
  const [isPending, startTransition] = useTransition();
  const [isEditOpen, setIsEditOpen] = useState(false);

  const [name, setName] = useState(user.name ?? "");
  const [email, setEmail] = useState(user.email);
  const [roleId, setRoleId] = useState(String(user.roleId));

  const handleUpdate = () => {
    startTransition(async () => {
      try {
        await updateUser(user.id, { name, email, roleId: Number(roleId) });
        toast.success("Usuario actualizado correctamente");
        setIsEditOpen(false);
      } catch (error: unknown) {
        toast.error(
          error instanceof Error ? error.message : "Error al actualizar"
        );
      }
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      try {
        await deleteUser(user.id);
        toast.success("Usuario eliminado");
      } catch (error: unknown) {
        toast.error(
          error instanceof Error ? error.message : "Error al eliminar"
        );
      }
    });
  };

  return (
    <div className="flex items-center justify-end gap-1">
      {/* ── Editar ── */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:text-blue-400 dark:hover:bg-blue-950/30 transition-all"
            title="Editar usuario"
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </DialogTrigger>

        <DialogContent className="rounded-3xl border border-slate-200 dark:border-slate-700/60 shadow-2xl bg-white dark:bg-slate-900 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
              Editar usuario
            </DialogTitle>
            <DialogDescription className="font-medium text-slate-500 dark:text-slate-400">
              Modifica los datos de{" "}
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {user.name}
              </span>
              .
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 pt-2">
            {/* Nombre */}
            <div className="space-y-1.5">
              <Label
                htmlFor={`user-name-${user.id}`}
                className="text-sm font-bold text-slate-700 dark:text-slate-300"
              >
                Nombre
              </Label>
              <Input
                id={`user-name-${user.id}`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre completo"
                className="rounded-xl h-11 bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:ring-0"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label
                htmlFor={`user-email-${user.id}`}
                className="text-sm font-bold text-slate-700 dark:text-slate-300"
              >
                Correo electrónico
              </Label>
              <Input
                id={`user-email-${user.id}`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                className="rounded-xl h-11 bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:ring-0"
              />
            </div>

            {/* Rol */}
            <div className="space-y-1.5">
              <Label
                htmlFor={`user-role-${user.id}`}
                className="text-sm font-bold text-slate-700 dark:text-slate-300"
              >
                Rol
              </Label>
              <Select value={roleId} onValueChange={setRoleId}>
                <SelectTrigger
                  id={`user-role-${user.id}`}
                  className="rounded-xl h-11 bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-0 focus:border-blue-500"
                >
                  <SelectValue placeholder="Selecciona un rol" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl">
                  {roles.map((r) => (
                    <SelectItem
                      key={r.id}
                      value={String(r.id)}
                      className="rounded-xl font-medium text-slate-700 dark:text-slate-200 focus:bg-blue-50 dark:focus:bg-blue-950/40 focus:text-blue-600 dark:focus:text-blue-400"
                    >
                      {r.roleName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Acciones */}
            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => setIsEditOpen(false)}
                disabled={isPending}
                className="rounded-xl font-bold border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancelar
              </Button>
              <Button
                onClick={handleUpdate}
                disabled={isPending || !name.trim() || !email.trim()}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 px-6"
              >
                {isPending && (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                )}
                Guardar cambios
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Eliminar ── */}
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={isPending}
            className="h-9 w-9 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-950/30 transition-all"
            title="Eliminar usuario"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </AlertDialogTrigger>

        <AlertDialogContent className="rounded-3xl border border-slate-200 dark:border-slate-700/60 shadow-2xl bg-white dark:bg-slate-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
              ¿Eliminar usuario?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-medium text-slate-500 dark:text-slate-400">
              Esto eliminará permanentemente a{" "}
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {user.name}
              </span>{" "}
              junto con todas sus sesiones y datos asociados. Esta acción no se
              puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter className="mt-4 gap-2">
            <AlertDialogCancel className="rounded-xl font-bold border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 text-white rounded-xl font-bold shadow-lg shadow-red-600/20"
            >
              Eliminar permanentemente
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

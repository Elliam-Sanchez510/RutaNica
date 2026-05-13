import { getAllUsers } from "../../actions/usuarios/getUser";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Users as UsersIcon, 
  Search, 
  MoreVertical, 
  UserPlus,
  Mail,
  Shield,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function AdminUsuariosPage() {
  const users = await getAllUsers();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">Gestión de Usuarios</h1>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">Administra y supervisa todos los usuarios registrados en la plataforma.</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 px-6">
          <UserPlus className="mr-2 h-5 w-5" /> Nuevo Usuario
        </Button>
      </div>

      {/* Stats Cards (Optional but adds value) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden group">
          <div className="h-1 bg-emerald-500 w-full opacity-50 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Total Usuarios</CardTitle>
            <div className="h-10 w-10 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <UsersIcon className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-zinc-900 dark:text-white">{users.length}</div>
            <p className="text-xs text-zinc-500 mt-1">Registrados hasta la fecha</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden group">
          <div className="h-1 bg-blue-500 w-full opacity-50 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Administradores</CardTitle>
            <div className="h-10 w-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Shield className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-zinc-900 dark:text-white">
              {users.filter(u => u.role === "ADMIN").length}
            </div>
            <p className="text-xs text-zinc-500 mt-1">Usuarios con permisos elevados</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden group">
          <div className="h-1 bg-amber-500 w-full opacity-50 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Usuarios Activos</CardTitle>
            <div className="h-10 w-10 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Calendar className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-zinc-900 dark:text-white">{users.length}</div>
            <p className="text-xs text-zinc-500 mt-1">Usuarios con cuenta activa</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Table */}
      <Card className="border-none shadow-xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-100 dark:border-zinc-800/50">
        <CardHeader className="border-b border-zinc-100 dark:border-zinc-800/50 pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-xl font-bold">Listado de Usuarios</CardTitle>
              <CardDescription>Visualiza y administra los detalles de cada usuario.</CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input 
                placeholder="Filtrar por nombre o email..." 
                className="pl-10 bg-zinc-50 dark:bg-zinc-800/50 border-none rounded-xl h-10 w-full"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-zinc-50/50 dark:bg-zinc-800/30">
                <TableRow className="border-none hover:bg-transparent">
                  <TableHead className="w-[80px] px-6 py-4 font-bold text-zinc-500">ID</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-zinc-500">Usuario</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-zinc-500">Email</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-zinc-500 text-center">Rol</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-zinc-500 text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="border-b border-zinc-50 dark:border-zinc-800/50 hover:bg-zinc-50/30 dark:hover:bg-zinc-800/20 transition-colors">
                    <TableCell className="px-6 py-4 font-mono text-zinc-400 text-xs">#{user.id}</TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white dark:border-zinc-800 shadow-sm">
                          <AvatarImage src={user.image || ""} />
                          <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white font-bold text-xs">
                            {user.name?.charAt(0) || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-bold text-zinc-900 dark:text-zinc-100">{user.name || "N/A"}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                        <Mail className="h-3.5 w-3.5" />
                        <span className="text-sm font-medium">{user.email}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-center">
                      <Badge 
                        variant={user.role === "ADMIN" ? "default" : "secondary"}
                        className={user.role === "ADMIN" 
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border-none px-3 py-1 font-bold tracking-tighter" 
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-none px-3 py-1 font-bold tracking-tighter"
                        }
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-right">
                      <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
                        <MoreVertical className="h-5 w-5 text-zinc-400" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        {users.length === 0 && (
          <div className="py-20 text-center">
            <UsersIcon className="h-12 w-12 text-zinc-200 dark:text-zinc-800 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">No se encontraron usuarios</h3>
            <p className="text-zinc-500">Parece que aún no hay registros en la base de datos.</p>
          </div>
        )}
      </Card>
    </div>
  );
}

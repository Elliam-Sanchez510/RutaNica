import { getAllUsers } from "../../actions/usuarios/getAllUser";
import { getAllRoles } from "../../actions/usuarios/getAllRoles";
import {
  Table,
  TableBody,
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
  UserPlus,
  Mail,
  Shield,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getTranslations } from "next-intl/server";
import { UserActions } from "./UserActions";

export default async function AdminUsuariosPage() {
  const t = await getTranslations("Admin.users");
  const [users, roles] = await Promise.all([getAllUsers(), getAllRoles()]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{t("title")}</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">{t("subtitle")}</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 px-6">
          <UserPlus className="mr-2 h-5 w-5" /> {t("newUser")}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-white dark:bg-slate-900 rounded-2xl overflow-hidden group">
          <div className="h-1 bg-emerald-500 w-full opacity-50 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t("totalUsers")}</CardTitle>
            <div className="h-10 w-10 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <UsersIcon className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900 dark:text-white">{users.length}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t("totalUsersDesc")}</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-white dark:bg-slate-900 rounded-2xl overflow-hidden group">
          <div className="h-1 bg-blue-600 w-full opacity-50 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t("admins")}</CardTitle>
            <div className="h-10 w-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Shield className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900 dark:text-white">
              {users.filter(u => u.role === "Admin").length}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t("adminsDesc")}</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-slate-900 rounded-2xl overflow-hidden group">
          <div className="h-1 bg-amber-500 w-full opacity-50 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t("activeUsers")}</CardTitle>
            <div className="h-10 w-10 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Calendar className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-slate-900 dark:text-white">{users.length}</div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t("activeUsersDesc")}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Table */}
      <Card className="border-none shadow-xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800/50">
        <CardHeader className="border-b border-slate-100 dark:border-slate-800/50 pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-xl font-bold text-slate-900 dark:text-white">{t("tableTitle")}</CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">{t("tableDesc")}</CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                placeholder={t("searchPlaceholder")}
                className="pl-10 bg-slate-50 dark:bg-slate-800/50 border-none rounded-xl h-10 w-full focus:ring-blue-500"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-slate-800/30">
                <TableRow className="border-none hover:bg-transparent">
                  <TableHead className="w-[80px] px-6 py-4 font-bold text-slate-400">{t("headerId")}</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-400">{t("headerUser")}</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-400">{t("headerEmail")}</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-400 text-center">{t("headerRole")}</TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-400 text-right">{t("headerActions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/30 dark:hover:bg-slate-800/20 transition-colors">
                    <TableCell className="px-6 py-4 font-mono text-slate-400 text-xs">#{user.id}</TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border-2 border-white dark:border-slate-800 shadow-sm">
                          <AvatarImage src={user.image || ""} />
                          <AvatarFallback className="bg-gradient-to-br from-blue-600 to-emerald-500 text-white font-bold text-xs">
                            {user.name?.charAt(0) || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-bold text-slate-900 dark:text-slate-100">{user.name || "N/A"}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        <Mail className="h-3.5 w-3.5" />
                        <span className="text-sm font-medium">{user.email}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-center">
                      <Badge 
                        variant={user.role === "Admin" ? "default" : "secondary"}
                        className={user.role === "Admin" 
                          ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border-none px-3 py-1 font-bold tracking-tighter" 
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-none px-3 py-1 font-bold tracking-tighter"
                        }
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-right">
                      <UserActions
                        user={{
                          id: user.id,
                          name: user.name,
                          email: user.email,
                          roleId: user.roleId,
                        }}
                        roles={roles}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        {users.length === 0 && (
          <div className="py-20 text-center">
            <UsersIcon className="h-12 w-12 text-slate-200 dark:text-slate-800 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t("noUsers")}</h3>
            <p className="text-slate-500">{t("noUsersDesc")}</p>
          </div>
        )}
      </Card>
    </div>
  );
}

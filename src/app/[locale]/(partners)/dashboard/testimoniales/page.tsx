import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, MessageSquareText, Star, XCircle } from "lucide-react";
import { getReceivedReviews, getReviewModerationStats } from "../dashboardActions";
import { ReviewModerationActions } from "./ReviewModerationActions";

type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";
type FilterStatus = "all" | "pending" | "approved" | "rejected";

const filterToStatus: Record<Exclude<FilterStatus, "all">, ReviewStatus> = {
    pending: "PENDING",
    approved: "APPROVED",
    rejected: "REJECTED"
};

const statusConfig = {
    PENDING: {
        label: "Pendiente",
        className: "bg-amber-100 text-amber-800",
        icon: Clock
    },
    APPROVED: {
        label: "Aprobado",
        className: "bg-emerald-100 text-emerald-800",
        icon: CheckCircle2
    },
    REJECTED: {
        label: "Rechazado",
        className: "bg-red-100 text-red-800",
        icon: XCircle
    }
};

function getInitials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");
}

function getHandle(name: string, email: string) {
    const cleanName = name.replace(/\s+/g, "");
    return `@${cleanName || email.split("@")[0]}`;
}

export default async function TestimonialesPage({
    searchParams
}: {
    searchParams?: Promise<{ status?: string }>;
}) {
    const params = await searchParams;
    const activeFilter = ["pending", "approved", "rejected"].includes(params?.status ?? "")
        ? (params?.status as FilterStatus)
        : "all";
    const status = activeFilter === "all" ? undefined : filterToStatus[activeFilter];

    const [reviews, stats] = await Promise.all([
        getReceivedReviews(status),
        getReviewModerationStats()
    ]);

    const statCards = [
        {
            title: "Total Testimoniales",
            value: stats.total,
            icon: MessageSquareText,
            className: "bg-blue-100 text-blue-700"
        },
        {
            title: "Pendientes",
            value: stats.pending,
            icon: Clock,
            className: "bg-amber-100 text-amber-700"
        },
        {
            title: "Aprobados",
            value: stats.approved,
            icon: CheckCircle2,
            className: "bg-emerald-100 text-emerald-700"
        },
        {
            title: "Rechazados",
            value: stats.rejected,
            icon: XCircle,
            className: "bg-red-100 text-red-700"
        }
    ];

    const filters = [
        { key: "all", label: "Todos", count: stats.total, href: "/dashboard/testimoniales" },
        { key: "pending", label: "Pendientes", count: stats.pending, href: "/dashboard/testimoniales?status=pending" },
        { key: "approved", label: "Aprobados", count: stats.approved, href: "/dashboard/testimoniales?status=approved" },
        { key: "rejected", label: "Rechazados", count: stats.rejected, href: "/dashboard/testimoniales?status=rejected" }
    ] satisfies { key: FilterStatus; label: string; count: number; href: string }[];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black tracking-tight text-slate-900">Testimoniales</h1>
                <p className="font-medium text-slate-500">
                    Modera los comentarios que los viajeros dejan en tus destinos antes de mostrarlos publicamente.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {statCards.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Card key={item.title} className="rounded-2xl border-none bg-white shadow-sm">
                            <CardContent className="flex items-center justify-between p-6">
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-slate-400">{item.title}</p>
                                    <p className="mt-2 text-3xl font-black text-slate-900">{item.value}</p>
                                </div>
                                <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", item.className)}>
                                    <Icon className="h-6 w-6" />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <Card className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <CardContent className="p-0">
                    <div className="grid grid-cols-2 gap-1 border-b border-slate-200 bg-slate-100 p-1 md:grid-cols-4">
                        {filters.map((filter) => (
                            <Link
                                key={filter.key}
                                href={filter.href}
                                className={cn(
                                    "rounded-lg px-4 py-2.5 text-center text-sm font-black text-slate-500 transition-colors hover:bg-white hover:text-slate-900",
                                    activeFilter === filter.key && "bg-white text-slate-950 shadow-sm"
                                )}
                            >
                                {filter.label} ({filter.count})
                            </Link>
                        ))}
                    </div>

                    {reviews.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-white hover:bg-white">
                                    <TableHead className="px-6 py-4 font-black text-slate-500">Usuario</TableHead>
                                    <TableHead className="py-4 font-black text-slate-500">Calificacion</TableHead>
                                    <TableHead className="py-4 font-black text-slate-500">Testimonial</TableHead>
                                    <TableHead className="py-4 font-black text-slate-500">Ubicacion</TableHead>
                                    <TableHead className="py-4 font-black text-slate-500">Estado</TableHead>
                                    <TableHead className="py-4 font-black text-slate-500">Fecha</TableHead>
                                    <TableHead className="py-4 text-right font-black text-slate-500">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reviews.map((review) => {
                                    const config = statusConfig[review.status];
                                    const StatusIcon = config.icon;
                                    const handle = getHandle(review.user.name, review.user.email);

                                    return (
                                        <TableRow key={review.id} className="hover:bg-slate-50">
                                            <TableCell className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="h-10 w-10 border border-slate-200">
                                                        <AvatarImage src={review.user.image || ""} alt={review.user.name} />
                                                        <AvatarFallback className="bg-blue-100 text-xs font-black text-blue-700">
                                                            {getInitials(review.user.name)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className="min-w-0">
                                                        <p className="truncate font-black text-slate-900">{review.user.name}</p>
                                                        <p className="truncate text-xs font-medium text-slate-500">{review.user.email}</p>
                                                        <p className="truncate text-xs font-medium text-slate-400">{handle}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-5">
                                                <div className="flex items-center gap-1">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <Star
                                                            key={star}
                                                            className={cn(
                                                                "h-4 w-4",
                                                                star <= review.rating
                                                                    ? "fill-yellow-400 text-yellow-400"
                                                                    : "text-slate-300"
                                                            )}
                                                        />
                                                    ))}
                                                    <span className="ml-1 text-xs font-bold text-slate-600">({review.rating})</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="max-w-xs whitespace-normal py-5">
                                                <p className="line-clamp-3 text-sm font-semibold leading-relaxed text-slate-800">
                                                    {review.comment}
                                                </p>
                                            </TableCell>
                                            <TableCell className="max-w-44 whitespace-normal py-5 text-sm font-semibold text-slate-600">
                                                {review.location || "Sin ubicacion"}
                                            </TableCell>
                                            <TableCell className="py-5">
                                                <Badge className={cn("border-none font-bold", config.className)}>
                                                    <StatusIcon className="mr-1 h-3 w-3" />
                                                    {config.label}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-5 text-sm font-medium text-slate-500">
                                                {new Date(review.createdAt).toLocaleString("es-NI", {
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric",
                                                    hour: "2-digit",
                                                    minute: "2-digit"
                                                })}
                                            </TableCell>
                                            <TableCell className="py-5 text-right">
                                                <ReviewModerationActions
                                                    reviewId={review.id}
                                                    currentStatus={review.status}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    ) : (
                        <div className="py-20 text-center">
                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-50">
                                <MessageSquareText className="h-10 w-10 text-slate-300" />
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-slate-900">No hay testimoniales en este filtro</h3>
                            <p className="mx-auto max-w-sm font-medium text-slate-500">
                                Cuando los viajeros comenten tus destinos, apareceran aqui para que los moderes.
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

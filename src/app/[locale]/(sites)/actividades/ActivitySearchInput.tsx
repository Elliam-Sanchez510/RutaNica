"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function ActivitySearchInput() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleChange = (value: string) => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            if (value.trim()) {
                params.set("q", value.trim());
            } else {
                params.delete("q");
            }
            router.push(`?${params.toString()}`);
        }, 400);
    };

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="text"
                    defaultValue={searchParams.get("q") ?? ""}
                    placeholder="Buscar actividades, deportes, aventuras..."
                    onChange={(e) => handleChange(e.target.value)}
                    className="h-16 rounded-full border-0 bg-white pl-12 pr-4 text-base shadow-2xl focus-visible:ring-2 focus-visible:ring-orange-500"
                />
            </div>
        </div>
    );
}

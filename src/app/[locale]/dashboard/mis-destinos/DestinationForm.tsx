"use client";

import Image from "next/image";
import { ChangeEvent, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { createDestination, updateDestination } from "../actions/dashboardActions";
import { toast } from "sonner";
import { uploadImage } from "@/lib/supabase/storage";
import { Loader2, Image as ImageIcon, Upload } from "lucide-react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

const LocationPicker = dynamic(
  () => import("@/components/LocationPicker"),
  { ssr: false, loading: () => <div className="h-64 rounded-2xl bg-slate-100 animate-pulse flex items-center justify-center text-sm text-slate-400">Cargando mapa...</div> }
);

interface Category {
  id: number;
  name: string;
}

interface DestinationFormValues {
  name: string;
  location: string;
  description: string;
  price: string;
  categoryId: string;
  image: string;
  latitude: number | null;
  longitude: number | null;
}

export function DestinationForm({
  categories,
  onSuccess,
  initialValues,
  destinationId,
  submitLabel = "Publicar Destino"
}: {
  categories: Category[];
  onSuccess: () => void;
  initialValues?: DestinationFormValues;
  destinationId?: number;
  submitLabel?: string;
}) {
  const tForm = useTranslations("Dashboard.destinations.form");
  const defaultValues: DestinationFormValues = initialValues ?? {
    name: "",
    location: "",
    description: "",
    price: "",
    categoryId: "",
    image: "",
    latitude: null,
    longitude: null,
  };
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [formData, setFormData] = useState<DestinationFormValues>(defaultValues);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setUploadingImage(true);

    try {
      const result = await uploadImage(file, "destinations");

      if (!result.success || !result.url) {
        throw new Error(result.error || tForm("errorImageUpload"));
      }

      setFormData((current) => ({ ...current, image: result.url! }));
      toast.success("Imagen subida correctamente.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al subir la imagen");
    } finally {
      setUploadingImage(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.categoryId) {
      toast.error(tForm("selectCategory"));
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        location: formData.location,
        description: formData.description,
        price: formData.price,
        categoryId: parseInt(formData.categoryId),
        image: formData.image || undefined,
        latitude: formData.latitude || undefined,
        longitude: formData.longitude || undefined,
      };

      if (destinationId) {
        await updateDestination(destinationId, payload);
        toast.success(tForm("successUpdate"));
      } else {
        await createDestination(payload);
        toast.success(tForm("successCreate"));
        setFormData(defaultValues);
      }

      onSuccess();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : destinationId
            ? tForm("errorUpdate")
            : tForm("errorCreate")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pt-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{tForm("nameLabel")}</Label>
          <Input
            id="name"
            placeholder={tForm("namePlaceholder")}
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="rounded-xl border-slate-200"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="categoryId">{tForm("categoryLabel")}</Label>
          <Select
            value={formData.categoryId}
            onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
            required
          >
            <SelectTrigger className="rounded-xl border-slate-200">
              <SelectValue placeholder={tForm("categoryPlaceholder")} />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </SelectItem>
                ))
              ) : (
                <div className="p-4 text-xs text-slate-500 text-center">
                  {tForm("noCategories")}
                </div>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">{tForm("locationLabel")}</Label>
        <Input
          id="location"
          placeholder={tForm("locationPlaceholder")}
          required
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className="rounded-xl border-slate-200"
        />
      </div>

      <LocationPicker
        latitude={formData.latitude}
        longitude={formData.longitude}
        onLocationChange={(lat, lng) => setFormData((prev) => ({ ...prev, latitude: lat, longitude: lng }))}
      />

      <div className="space-y-2">
        <Label htmlFor="description">{tForm("descriptionLabel")}</Label>
        <Textarea
          id="description"
          placeholder={tForm("descriptionPlaceholder")}
          required
          className="min-h-[120px] rounded-xl border-slate-200"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="price">{tForm("priceLabel")}</Label>
          <Input
            id="price"
            placeholder={tForm("pricePlaceholder")}
            required
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="rounded-xl border-slate-200"
          />
        </div>
        <div className="space-y-2">
          <Label>{tForm("imageLabel")}</Label>
          <div className="space-y-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
              disabled={uploadingImage || loading}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingImage || loading}
              className="flex h-32 w-full items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 text-slate-500 transition hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {uploadingImage ? (
                <span className="flex items-center gap-2 font-medium">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {tForm("imageUploading")}
                </span>
              ) : formData.image ? (
                <span className="flex items-center gap-2 font-medium text-blue-600">
                  <Upload className="h-4 w-4" />
                  {tForm("imageChange")}
                </span>
              ) : (
                <span className="flex items-center gap-2 font-medium">
                  <Upload className="h-4 w-4" />
                  {tForm("imageSelect")}
                </span>
              )}
            </button>

            <div className="relative">
              <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="image"
                placeholder={tForm("imageUrlPlaceholder")}
                className="pl-10 rounded-xl border-slate-200"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              />
            </div>

            {formData.image ? (
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 aspect-[16/10]">
                <Image
                  src={formData.image}
                  alt="Vista previa del destino"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            ) : null}
            <p className="text-xs text-slate-500">
              {tForm("imageHint")}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          type="submit"
          disabled={loading || uploadingImage}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-8"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {destinationId ? tForm("saving") : tForm("publishing")}
            </>
          ) : (
            submitLabel
          )}
        </Button>
      </div>
    </form>
  );
}

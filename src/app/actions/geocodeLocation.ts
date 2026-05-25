"use server";

export async function geocodeLocation(query: string) {
  if (!query || query.trim().length < 2) return [];

  const searchTerm = query.includes("Nicaragua") ? query : `${query}, Nicaragua`;

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchTerm)}&limit=10&addressdetails=1`,
      {
        headers: {
          "User-Agent": "RutaNica/1.0",
          "Accept": "application/json",
        },
      }
    );

    if (!res.ok) return [];

    const data = await res.json();

    if (data.length === 0) {
      const resFallback = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=8`,
        {
          headers: {
            "User-Agent": "RutaNica/1.0",
            "Accept": "application/json",
          },
        }
      );
      if (!resFallback.ok) return [];
      const dataFallback = await resFallback.json();
      return dataFallback.map((r: any) => ({
        lat: parseFloat(r.lat),
        lng: parseFloat(r.lon),
        name: [r.name, r.address?.city || r.address?.town || r.address?.state || ""].filter(Boolean).join(", "),
      }));
    }

    return data.map((r: any) => ({
      lat: parseFloat(r.lat),
      lng: parseFloat(r.lon),
      name: [r.name, r.address?.city || r.address?.town || r.address?.state || ""].filter(Boolean).join(", "),
    }));
  } catch {
    return [];
  }
}

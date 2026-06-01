import {
    Compass,
    Waves,
    Mountain,
    Bike,
    Camera,
    Wind,
} from "lucide-react";

export const activityTypes = [
    { name: "Todas", icon: Compass, color: "bg-blue-600" },
    { name: "Acuáticas", icon: Waves, color: "bg-cyan-500" },
    { name: "Aventura", icon: Mountain, color: "bg-orange-500" },
    { name: "Ciclismo", icon: Bike, color: "bg-green-500" },
    { name: "Fotografía", icon: Camera, color: "bg-purple-500" },
    { name: "Extremas", icon: Wind, color: "bg-red-500" },
];

export const difficulties = ["Fácil", "Moderado", "Difícil", "Extremo"];

export const activities = [
    {
        id: 1,
        name: "Surf en San Juan del Sur",
        location: "San Juan del Sur, Rivas",
        type: "Acuáticas",
        difficulty: "Moderado",
        duration: "3 horas",
        groupSize: "2-8 personas",
        price: 45,
        rating: 4.9,
        reviews: 234,
        image: "/san-juan-del-sur-nicaragua-beach-sunset-boats.jpg",
        description:
            "Aprende a surfear en las mejores olas del Pacífico nicaragüense con instructores certificados",
        featured: true,
        includes: ["Tabla de surf", "Instructor", "Equipo de seguridad"],
    },
    {
        id: 2,
        name: "Senderismo Volcán Concepción",
        location: "Ometepe, Rivas",
        type: "Aventura",
        difficulty: "Difícil",
        duration: "8-10 horas",
        groupSize: "4-12 personas",
        price: 65,
        rating: 4.8,
        reviews: 189,
        image: "/ometepe-island-nicaragua-twin-volcanoes-lake.jpg",
        description:
            "Conquista uno de los volcanes más impresionantes de Nicaragua con vistas espectaculares",
        featured: true,
        includes: ["Guía experto", "Almuerzo", "Transporte"],
    },
    // ...agrega el resto de tus actividades aquí
];

🚀 Proyecto Next.js: Guía de Inicio Rápido
Este proyecto fue inicializado con create-next-app y utiliza el App Router de Next.js.

💻 1. Requisitos
Asegúrate de tener Node.js (versión 18.x o superior) instalado en tu entorno de desarrollo.

🛠️ 2. Configuración Inicial (Instalación de Dependencias)
Antes de levantar el proyecto por primera vez, necesitas instalar todas las dependencias necesarias.

Ejecuta el siguiente comando en la raíz del directorio del proyecto, usando tu gestor de paquetes preferido:

npm install
# o
yarn install
# o
pnpm install


🏃 3. Levantar el Servidor de Desarrollo
Una vez instaladas las dependencias, puedes iniciar el servidor de desarrollo local.

Ejecuta uno de los siguientes comandos:

npm run dev
# o
yarn dev
# o
pnpm dev


El servidor estará disponible en:
http://localhost:3000

La página se actualizará automáticamente (Hot Reload) cada vez que edites archivos dentro de la carpeta app/.

📦 4. Estructura del Proyecto
El código de la página principal se encuentra en app/page.tsx.

🔤 Optimización de Fuentes
Este proyecto utiliza la fuente Geist optimizada automáticamente a través de la característica next/font.

🚢 5. Despliegue (Production Build)
Para generar una versión optimizada lista para producción, puedes usar el comando build:

npm run build


Una vez generado el build, puedes iniciar el servidor de producción de forma local (aunque lo ideal es usar Vercel o similar):

npm run start


📚 Recursos de Aprendizaje
Si deseas profundizar en Next.js, aquí tienes la documentación oficial:

Documentación de Next.js

Tutorial Interactivo (Learn Next.js)
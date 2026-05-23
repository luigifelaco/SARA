CÓMO USAR ESTA LANDING

1. Abre la carpeta assets/fotos.
2. Mete tus imágenes dentro.
3. Nómbralas así:
   foto-1.jpg
   foto-2.jpg
   foto-3.jpg
   foto-4.jpg
   foto-5.jpg
   foto-6.jpg

4. Si quieres más fotos:
   - Mete más imágenes en assets/fotos.
   - Abre script.js.
   - Añade los nombres dentro de imageFiles.

Ejemplo:
const imageFiles = [
  "foto-1.jpg",
  "foto-2.jpg",
  "foto-3.jpg",
  "foto-4.jpg",
  "foto-5.jpg",
  "foto-6.jpg",
  "foto-7.jpg",
  "foto-8.jpg"
];

5. Abre index.html con Live Server en VS Code.
6. Para subirlo online, puedes usar Firebase Hosting, Netlify o Vercel.

IMPORTANTE:
- La primera imagen que carga es assets/fotos/foto-1.jpg.
- Si no existe foto-1.jpg, verás la imagen rota. No es magia negra, es HTML siendo HTML.

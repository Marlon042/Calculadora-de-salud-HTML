# Brújula — calculadora de salud

Una experiencia web estática en español para explorar indicadores de salud estimados. Incluye una página de inicio y una calculadora adaptable a móviles y escritorio.

## Probar en localhost

Ejecuta `node dev-server.js` y abre <http://localhost:8000>. Consulta [instructions.md](instructions.md) para más detalles y preparar un futuro despliegue en Cloudflare Pages.

## Contenido

- `public/`: páginas, estilos y JavaScript del sitio.
- `dev-server.js`: servidor local sin dependencias.
- `instructions.md`: instrucciones de desarrollo y despliegue.
- `CHANGELOG.md`: historial de cambios.

Los cálculos se realizan en el navegador; el proyecto no envía ni almacena los datos del formulario. Los resultados son orientativos y no sustituyen la evaluación de un profesional de la salud.

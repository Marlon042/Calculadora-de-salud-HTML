# Instrucciones del proyecto

## Requisitos

- Un navegador actualizado.
- Node.js 18 o posterior para usar el servidor local incluido.

No se necesitan dependencias, compilación ni variables de entorno.

## Ejecutar en localhost

Desde la raíz del proyecto, ejecuta:

```sh
node dev-server.js
```

Abre <http://localhost:8000>. Detén el servidor con `Ctrl+C`. El servidor solo escucha en tu equipo y no requiere paquetes adicionales.

## Estructura

- `public/index.html`: página principal y CTA a la calculadora.
- `public/calculadora.html`: formulario y panel de resultados.
- `public/styles.css`: estilos compartidos y diseño adaptable.
- `public/app.js`: cálculos y presentación de resultados.
- `dev-server.js`: servidor estático de desarrollo local; no forma parte del despliegue.

El proyecto usa HTML, CSS y JavaScript nativos. Evita introducir dependencias para mantener sencillo el despliegue como sitio estático.

## Despliegue futuro en Cloudflare Pages

1. Sube el proyecto a un repositorio de GitHub.
2. En Cloudflare, crea un proyecto de Pages y conecta el repositorio.
3. Configura la raíz de publicación como `public`.
4. Deja vacío el comando de compilación; no hay paso de build.
5. Inicia el despliegue y verifica tanto `/` como `/calculadora.html`.

Al actualizar el repositorio conectado, Cloudflare Pages podrá publicar los cambios automáticamente. No se requiere configuración de Functions para esta versión.

## Alcance y cuidado de datos

Los cálculos se ejecutan localmente en el navegador y no se envían a una API. Los indicadores son estimaciones generales para personas adultas, no diagnósticos ni recomendaciones médicas. La estimación de agua es una referencia general y no debe usarse como objetivo individual, especialmente ante una indicación médica de limitar líquidos.

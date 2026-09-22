# Portfolio de Maité Puente

One-page estática hecha con HTML5, CSS3 y JavaScript vanilla, sin dependencias de ejecución ni proceso de compilación.

## Estructura

```text
portfolio/
  index.html              Contenido semántico y metadatos SEO/Open Graph
  css/styles.css          Estilos mobile-first y movimiento reducido
  js/main.js              Menú móvil, disponibilidad del CV y fades
  assets/favicon.svg      Favicon con la inicial
  assets/images/maite.jpg  Fotografía profesional
  assets/projects/        Reservado para capturas reales de proyectos
  assets/cv/              Agregar maite-puente-cv.pdf
  README.md
```

## Abrir localmente

Abrir `index.html` con doble clic en el navegador. No requiere servidor, npm ni instalación. Los enlaces internos, el menú y los estilos funcionan también desde el sistema de archivos.

La carpeta real del proyecto es `D:\trabajo\maite-portfolio`.

**Opción A:** abrir `D:\trabajo\maite-portfolio\index.html`, no solamente la carpeta. Desde PowerShell:

```powershell
Start-Process 'D:\trabajo\maite-portfolio\index.html'
```

**Opción B:** si tenés Python instalado, ejecutar en PowerShell o en la terminal de VS Code:

```powershell
Set-Location 'D:\trabajo\maite-portfolio'
python -m http.server 8000 --bind 127.0.0.1 --directory 'D:\trabajo\maite-portfolio'
```

Abrir `http://127.0.0.1:8000/` o `http://127.0.0.1:8000/index.html`. Detener el servidor con `Ctrl+C`. Si el puerto está ocupado, usar `8001` tanto en el comando como en la URL. Si tu instalación ofrece `py` en vez de `python`, reemplazar el nombre del comando.

Si aparece un índice de carpetas, verificar la dirección y la raíz del servidor. El comando anterior fija explícitamente la carpeta correcta, que contiene `index.html`. Todas las rutas de recursos de la página son relativas a ese archivo.

## Recursos pendientes

- **Foto incorporada:** `assets/images/maite.jpg`. Se muestra directamente, también sin JavaScript. El contenedor conserva su recorte vertical, `object-fit: cover` y tamaño reservado. Ajustar `object-position` en `.portrait img` si el rostro necesita otro encuadre.
- **CV:** agregar `assets/cv/maite-puente-cv.pdf` y cambiar `cvAvailable` a `true` en `js/main.js`. Hasta entonces se muestra “CV próximamente” sin enlace roto. Si se quiere ofrecer la descarga sin JavaScript, quitar `hidden` del enlace `.cv-link` y ocultar `.cv-pending` en HTML una vez disponible el archivo.
- **Proyectos:** cada tarjeta contiene un `figure.project-media` oculto. Para agregar una captura auténtica, guardar el archivo en `assets/projects/`, insertar dentro del figure un `img` con ruta relativa, alt descriptivo, width, height y `loading="lazy"`, y quitar `hidden` del figure. No quitarlo antes de incorporar la imagen. El espacio usa una proporción 16:10 y muestra la captura completa sin recortarla.
- **Discord:** se muestra el usuario `maitepuente` como texto seleccionable. No se inventó un enlace de perfil a partir del username.
- **Vista previa social:** se incluyen título, descripción, idioma y tipo Open Graph. Cuando exista dominio definitivo, agregar `og:url`, URL canónica y, si se dispone de una imagen social real, `og:image` con su URL absoluta.

## Desplegar posteriormente en Vercel

Publicar esta carpeta como raíz de un proyecto estático. Si se importa desde un repositorio, seleccionar la carpeta que contiene `index.html` como Root Directory, usar el preset Other, dejar el comando de compilación vacío y servir la raíz como directorio de salida. No hay dependencias que instalar ni servidor backend. También se puede desplegar desde esta carpeta con Vercel CLI cuando se configure una cuenta.

No se realizó despliegue, commit ni push en esta entrega.

## Mantenimiento y accesibilidad

Editar contenido en HTML y colores en las variables al inicio del CSS. Los contenidos y enlaces permanecen disponibles sin JavaScript. Incluye enlace para saltar al contenido, focos visibles, navegación por teclado, botón de menú con estado accesible, cierre con Escape y respeto de `prefers-reduced-motion`. Los enlaces externos abren una pestaña nueva y usan `noopener noreferrer`. No hay formulario que almacene datos: el correo abre el cliente de email del visitante.

# Verificador de Precios – Guía para ponerlo en marcha

App para consultar precios y ofertas del súper escaneando el código de barras con la cámara del celular.

## Qué hay en esta carpeta
- `index.html` → la app (v56)
- `sw.js`, `manifest.webmanifest`, `icono-192.png`, `icono-512.png` → para instalarla como app y usarla sin conexión
- `librerias/` → Tailwind (ya compilado), escáner, lector de Excel y tipografía Inter. No necesitan internet.
- `.nojekyll` → evita problemas con GitHub Pages (archivo oculto; si no podés subirlo, omitilo).

La cámara solo funciona con **HTTPS** (o en `localhost`). Por eso se publica en GitHub Pages.

---

## PARTE 1 – Probarlo en tu PC (opcional)
1. Descomprimí el zip.
2. Abrí una terminal dentro de la carpeta y ejecutá: `python3 -m http.server 8000`
3. Abrí `http://localhost:8000` en Chrome.

## PARTE 2 – Publicarlo en GitHub (gratis)
1. Creá una cuenta en https://github.com (si no tenés).
2. Creá un repositorio nuevo: **New repository**.
   - Nombre: `Verificador-de-precios`. Público. Marcá "Add a README".
3. Entrá al repo → **Add file → Upload files**. Arrastrá **el contenido** de la carpeta (index.html, sw.js, manifest, íconos y la carpeta `librerias` completa, con `fonts` adentro).
4. **Commit changes**.
5. Activá Pages: **Settings → Pages → Build and deployment → Deploy from a branch → Branch: main / (root) → Save**.
6. Esperá 1–2 minutos. Tu link será: `https://TU-USUARIO.github.io/Verificador-de-precios/`

> **Importante:** la app viene configurada para el repo `F-A-C/Verificador-de-precios`. Si tu usuario o repo es otro, abrí `index.html` con el Bloc de notas, buscá `const GH_REPO = "F-A-C/Verificador-de-precios";` (línea ~826) y cambialo por `"TU-USUARIO/NOMBRE-DEL-REPO"`. Guardá y subí de nuevo el archivo.

## PARTE 3 – Clave para publicar el catálogo (solo administrador)
Con esta clave la app guarda `catalogo.json` en tu repo y todos los celulares ven los mismos precios.
1. GitHub → tu foto → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Nombre: `verificador`. Expiración: la más larga que permita.
3. **Repository access → Only select repositories** → elegí tu repo.
4. **Permissions → Repository permissions → Contents: Read and write**.
5. Generá y **copiá la clave** (se muestra una sola vez; guardala en un lugar privado).
6. Abrí el link con `#admin` al final: `https://TU-USUARIO.github.io/Verificador-de-precios/#admin`
7. En el panel de administrador pegá la clave y tocá **Guardar clave**.

**Nunca compartas la clave ni la pongas dentro de index.html.** Solo se guarda en el dispositivo del administrador.

## PARTE 4 – Cargar los datos
Con el modo administrador activo:
1. **base de datos.xlsx** (columnas: `codigo_productos, presentacion, cod1, cod2, producto, Grupo, activo`): sección "base maestra de artículos".
2. **Padrón de Artículos Simplificado (.xlsx)**: sección del padrón.
3. Ofertas y precios del día: con sus botones (hay una plantilla de 5 hojas descargable en la app).
4. Activá **"Publicar automáticamente después de importar"** o tocá **Publicar**. Tarda 1–2 minutos en verse en los demás celulares.

## PARTE 5 – Usarlo en el súper
- **Android:** abrí el link en Chrome → menú ⋮ → *Instalar aplicación*.
- **iPhone:** Safari → Compartir → *Agregar a pantalla de inicio*.
- Aceptá el permiso de **cámara** cuando lo pida.
- Para el resto del personal usá el link normal (sin `#admin`): solo consultan.

## Actualizar la app más adelante
Reemplazá `index.html` en el repo por el nuevo. La app avisa "Hay una versión nueva" y se actualiza al tocar el aviso.

## Problemas comunes
| Problema | Solución |
|---|---|
| La cámara no abre | El link debe empezar con `https://` y hay que aceptar el permiso de cámara. |
| Página sin estilos | Verificá que `librerias/` se subió completa (incluida `fonts/`). |
| No publica el catálogo | La clave debe tener *Contents: Read and write* y `GH_REPO` debe coincidir con tu repo. |
| No se ven los cambios | Esperá 2 minutos y recargá; si persiste, tocá el aviso de versión nueva. |
| Se perdió el modo admin | Abrí de nuevo el link con `#admin`. |

Hacé una **copia de seguridad** del catálogo con el botón de copia (descarga un .json) cada tanto.

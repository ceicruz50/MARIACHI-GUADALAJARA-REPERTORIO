# Actualización de www/ — app nativa (Capacitor)

Fecha: 1 dic 2026.

## Qué versión quedó en www/

La versión actual de la app web, tomada del export oficial fresco del
artefacto `libro-de-canciones` (1 dic 2026, 01:58; 1.520.348 bytes),
que corresponde a la build con caché `mg-app-v28` de la app web. Incluye:

- **Variantes Violines / Trompetas / Armonías**: menú desplegable
  «Instrumento» en portada e índice; al cambiar de variante cambian
  juntos foto, título y libros. Trompetas y Armonías generan su
  titulación automáticamente desde los PDF/carpeta que se elijan para
  cada variante, sin mezclarse.
- **Compartir partitura** (menú ••• del visor, vía Compartir/AirDrop
  del iPad, con descarga de respaldo) y **Recibir partitura** (abre la
  recibida de una vez para tocarla, sin titular; el archivo queda en
  Archivos para agregarlo después).
- El archivo rechazado `assets/icon-armonias.jpg` **no** está: Armonías
  usa su portada (`portada-armonias.jpg`) como icono del menú.
- Todo lo anterior sigue: 751 canciones / 1003 páginas / 6 libros
  (Violines), buscador, visor sin barra inferior, pedal Bluetooth,
  setlists, modo Escenario, panel «Libros sin internet», apertura
  siempre en la pantalla de inicio.

No se tocó la configuración del proyecto: `capacitor.config.ts`,
`ios/`, `package.json` ni los workflows siguen igual (salvo la copia
de `www/` que hace `cap sync` en `ios/App/App/public`).

## Cómo se actualizó

1. `artifact.export` del slug `libro-de-canciones` (export fresco; el
   de `workspace/your_files/libro-de-canciones/` anterior, 01:22, era
   la v25 sin variantes).
2. El export trae la app embebida como `data:text/html;base64` (3
   copias idénticas de 347.067 bytes). Se decodificó a `index.html`.
3. Se aplicó la misma adaptación que ya usaba el proyecto para pasar
   de `assets/app.html` a `www/index.html`: rutas de recursos con
   prefijo `assets/`, `SHELL_URLS` adaptado a la raíz, comprobaciones
   de caché/worker con `index.html` en vez de `app.html`, y nombre de
   caché propio `mg-app-ind-v2` (antes `mg-app-ind-v1`, para invalidar
   la copia vieja). El comentario histórico sobre `assets/app.html` se
   sustituyó por el comentario corto del paquete independiente.
4. Imágenes nuevas copiadas desde las fotos fuente (dimensiones
   exactas, sin recorte): `148095_1_4nhu.jpg` →
   `assets/portada-trompetas.jpg` (1080×810) y `148091_0_lv3d.jpg` →
   `assets/portada-armonias.jpg` (1080×1350).
5. `www/sw.js`: caché `mg-app-ind-v1` → `mg-app-ind-v2` y las dos
   imágenes nuevas añadidas a la lista de precaché. `manifest.json`
   sin cambios (`start_url` y `scope` `./`).
6. Los PDF de los libros siguen sin ir en el proyecto (son ~450 MB):
   cada iPad los guarda desde el panel «Libros sin internet», igual
   que antes.

## Verificado aquí (sin Mac ni iPad)

- Servidor local (`python3 -m http.server`) sobre `www/`: las 17
  URLs (index.html, manifest.json, sw.js, pdf.js, pdf.worker.min.js,
  jsPDF, 3 fuentes, logo, 4 portadas, 3 iconos) responden **200**.
- El `index.html` servido contiene el menú de variantes
  (`data-variant-picker` ×4), «Compartir partitura» (×1),
  «Recibir partitura» (×3) y «751 canciones».
- Todas las referencias de archivos de `index.html` y `sw.js`
  existen en disco (sin faltantes).
- `node --check` OK en `www/sw.js` y en el script principal
  embebido en `index.html`.
- `npx cap sync ios` terminó bien (Node v24.22.1, Capacitor CLI
  presente): copió la web nueva a `ios/App/App/public/` (verificado:
  el `index.html` copiado tiene las variantes, «Compartir
  partitura» y las dos portadas nuevas). Avisos esperados en Linux:
  sin CocoaPods y sin `xcodebuild`.

## No verificado (hace falta Mac o iPad real)

- Compilación en Xcode (`xcodebuild`) y generación de la `.ipa`:
  la primera corrida de GitHub Actions lo dirá.
- La app corriendo en un iPad real: apertura sin internet en
  WKWebView (el service worker no corre ahí; los archivos van
  dentro de la app y su registro falla en silencio por el `.catch()`),
  guardado de PDF en IndexedDB, pedal Bluetooth, Compartir por
  AirDrop (`navigator.share`) y Recibir, y cambio de variante con
  generación de índice desde un PDF real (esa generación reutiliza
  las funciones del flujo de agregar libros ya en uso, pero no se
  pudo probar con un archivo real en esta máquina).
- Si la app web vuelve a cambiar en Muse, hay que repetir esta
  actualización (export fresco → decodificar → adaptar rutas →
  `npx cap sync ios`).

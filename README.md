# REPERTORIO MARIACHI GUADALAJARA — App nativa iOS

Este proyecto convierte la app web de partituras del Mariachi Guadalajara
en una **app nativa real para iPad**, con Capacitor (el estándar para
envolver una app web como app nativa). Es la misma app que ya usas:
751 canciones en 6 libros, buscador, visor de partituras, pedal Bluetooth,
setlists y modo Escenario.

> **Nota de versión:** la copia web incluida (`www/`) es la del paquete
> independiente v25 (1 dic 2026). Las funciones que llegaron después
> en la app web — variantes Violines / Trompetas / Armonías y
> Compartir / Recibir partitura por AirDrop — **todavía no están en
> este proyecto**. Para incluirlas, actualiza `www/` con una
> exportación nueva (ver "Actualizar la app web" abajo) y corre
> `npx cap sync ios`.

Uso personal, sin presupuesto. **No necesitas Mac**: la app se compila
gratis en la nube (GitHub Actions) y se instala en el iPad desde Windows
con AltStore.

## Qué hay en cada carpeta

| Carpeta / archivo | Qué es |
|---|---|
| `www/` | La app web completa (la misma del paquete independiente): `index.html`, `sw.js`, `manifest.json` y `assets/` con el lector de PDF, fuentes e imágenes. Esto es lo que ve el músico. |
| `ios/` | El proyecto nativo de Xcode, generado con Capacitor. No se edita a mano: se actualiza con `npx cap sync ios`. |
| `ios/App/App/Assets.xcassets/` | Icono de la app (la trompeta en fondo rojo, en todos los tamaños que pide Xcode) y pantalla de inicio negra con la trompeta. |
| `capacitor.config.ts` | Configuración de la app: nombre, identificador `com.mariachiguadalajara.repertorio`, fondo negro, orientación libre. |
| `.github/workflows/build-ios.yml` | La receta que compila la `.ipa` gratis en la nube cada vez que subes un cambio. |
| `assets-fuente/icono-1024.png` | El icono maestro (1024×1024) por si hay que regenerar los tamaños. |
| `package.json` | Dependencias (Capacitor 7). Se instalan con `npm ci`. |

## Requisitos (todo gratis)

1. Una PC con **Windows 10 u 11** y conexión a internet.
2. **Git** instalado ([git-scm.com](https://git-scm.com/download/win)) y
   **Node.js 20** ([nodejs.org](https://nodejs.org), el botón LTS).
3. Una cuenta de **GitHub** gratis ([github.com](https://github.com/signup)).
4. Tu **Apple ID** (el de tu iPhone/iPad, `ceicruz50@gmail.com`).
5. **AltServer** para Windows ([altstore.io](https://altstore.io), gratis).

## Paso 1. Subir el proyecto a GitHub (una sola vez)

1. En GitHub pulsa **+ → New repository**.
2. Nombre: por ejemplo `repertorio-mariachi`. Déjalo en **Public**
   (así la compilación en la nube es gratis e ilimitada) y pulsa
   **Create repository**.
3. En tu PC abre una terminal en esta carpeta y ejecuta:

   ```bat
   git init
   git add .
   git commit -m "App nativa iOS del Repertorio Mariachi Guadalajara"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/repertorio-mariachi.git
   git push -u origin main
   ```

   (Cambia `TU-USUARIO` por tu usuario de GitHub. Si te pide iniciar
   sesión, usa tu cuenta de GitHub.)
4. Si prefieres no usar comandos, instala **GitHub Desktop** y arrastra
   esta carpeta para crear el repositorio.

## Paso 2. Compilar la .ipa en la nube (gratis)

1. Al subir el proyecto, GitHub compila solo: ve a la pestaña
   **Actions** del repositorio y espera a que el trabajo
   **"Compilar iOS (.ipa)"** termine en verde (tarda unos 10–20 minutos
   la primera vez).
2. Al terminar, baja hasta **Artifacts** y descarga
   **`RepertorioMariachiGuadalajara-ipa`**. Dentro del ZIP viene el
   archivo `RepertorioMariachiGuadalajara.ipa`.
3. Cada vez que actualices la app (cambios en `www/`), súbelos con
   `git push` y se compila una `.ipa` nueva sola. Después de cada
   `git push`, en tu PC ejecuta `npx cap sync ios` antes de subir,
   para que el proyecto Xcode lleve la última versión de la app web.
4. También puedes compilar cuando quieras sin subir cambios: en
   **Actions → Compilar iOS (.ipa) → Run workflow**.

> La `.ipa` sale **sin firmar**. Eso es a propósito: la firma la pone
> AltStore con tu Apple ID al instalarla, y así no hay que guardar
> ninguna contraseña ni certificado en GitHub.

## Paso 3. Instalar AltServer en Windows

1. Descarga **AltServer** de [altstore.io](https://altstore.io) e instálalo.
2. Instala también **iTunes de Apple** (el de la página de Apple, no el
   de la Microsoft Store) y **iCloud para Windows**, si AltServer te los
   pide: son los que permiten que Windows hable con el iPad.
3. Abre AltServer (queda un icono en la bandeja del sistema, junto al
   reloj). Conecta el iPad por cable USB la primera vez.
4. En el iPad, si te pregunta, pulsa **Confiar en este equipo**.

## Paso 4. Instalar la .ipa en el iPad con AltStore

1. En el iPad, con internet, abre Safari y descarga **AltStore** desde
   [altstore.io](https://altstore.io) (botón de descarga → se instala
   con AltServer; sigue las instrucciones de la página).
2. Abre **AltStore** en el iPad e inicia sesión con tu Apple ID
   (`ceicruz50@gmail.com`) cuando te lo pida.
3. Pásate la `.ipa` al iPad (por correo, por Drive, por AirDrop o por
   cable) y ábrela eligiendo **AltStore**. AltStore la firma con tu
   Apple ID y la instala.
4. La primera vez, el iPad dirá que el desarrollador no es de confianza:
   ve a **Ajustes → General → VPN y gestión de dispositivos**, toca tu
   correo y pulsa **Confiar**.
5. Abre la app: verás la portada de siempre, a pantalla completa, sin
   Safari y sin Muse.

## El certificado de 7 días (importante)

- Con tu Apple ID **gratis**, Apple firma la app solo por **7 días**.
  Pasados los 7 días la app **no abre** hasta volver a firmarla.
- **No se borra nada**: ni la app, ni los libros guardados, ni tus
  favoritos o setlists. Solo hay que renovar la firma.
- **Renovación automática:** AltStore renueva la firma solo cuando el
  iPad y la PC están en el **mismo WiFi** y AltServer está abierto en
  la PC (incluso en segundo plano). Déjalo así y se renueva sin que
  hagas nada.
- **Si se te pasa la fecha:** vuelve a abrir AltStore en el iPad y
  pulsa **Refresh All**, o reinstala la misma `.ipa`. La app vuelve a
  funcionar con todo guardado.

## Qué cambia con cuenta de desarrollador de pago

La **cuenta de desarrollador de Apple cuesta 99 USD al año** y para
uso personal **no hace falta**. Con ella cambiaría:

- La firma dura **1 año** en vez de 7 días (nada de renovar cada semana).
- Se puede probar con **TestFlight** y, si un día quieres, publicarla
  en la **App Store** (tú dijiste que no la quieres vender ni subir a
  la tienda, así que no es necesario).
- La instalación sería con Xcode o TestFlight en vez de AltStore.

## Cómo queda el "sin internet" en la app nativa

- La app **abre sin internet** desde su icono, porque todos sus
  archivos van dentro de la propia app (ya no dependen de muse.ai
  ni de ningún servidor).
- El **service worker** de la versión web no corre dentro de la app
  nativa (WKWebView no lo permite) y no hace falta: los archivos ya
  son locales. Su registro falla en silencio y no estorba.
- Los **libros (PDF)** siguen sin venir dentro de la app, igual que
  antes: en cada iPad se guardan una vez desde el panel
  **"Libros sin internet"** (desde Drive con internet, o eligiendo
  los PDF del equipo). Después las canciones abren sin internet.
- Los datos guardados (libros, favoritos, setlists, títulos editados)
  viven en el iPad, dentro de la app, como antes.

## Actualizar la app web (`www/`)

Cuando la app web cambie (por ejemplo, al agregarse las variantes o
Compartir/Recibir), hay que traer la versión nueva a este proyecto:

1. Consigue la exportación nueva de la app web (el paquete
   independiente actualizado, con su `index.html`, `sw.js`,
   `manifest.json` y `assets/`).
2. Copia esos archivos encima de `www/` (reemplazando los viejos).
3. En la terminal, dentro de esta carpeta, ejecuta:

   ```bat
   npx cap sync ios
   ```

4. Sube los cambios a GitHub (`git add .`, `git commit`, `git push`)
   y se compila una `.ipa` nueva sola.

## Qué gana lo nativo a futuro (todavía no está hecho)

Esto es lo que permite una app nativa real y la versión web no puede:

- **Recibir AirDrop directo en la app:** que una partitura mandada por
  AirDrop se abra sola dentro de la app, sin pasar por Archivos.
- **Sincronizar los 3 iPads por MultipeerConnectivity** (Bluetooth +
  WiFi directo de Apple): que al pasar de hoja el líder, los otros dos
  iPads sigan la misma canción y página, sin internet y sin hotspot.
- **Pantalla completa real** sin barras de Safari ni trucos, y el pedal
  Bluetooth sin los límites del navegador.
- **Abrir partituras desde otras apps** ("Abrir con… Repertorio").

Todo eso necesita código nativo (Swift) además de la app web, y se
puede agregar después sobre este mismo proyecto.

## Si algo no funciona

- **Actions falla en GitHub:** abre el trabajo fallido, lee el paso en
  rojo (casi siempre es `npm ci` o `xcodebuild`) y revisa que hayas
  subido todos los archivos, incluida la carpeta `www/`.
- **AltStore dice que el Apple ID no sirve:** usa la contraseña de tu
  Apple ID normal. Si tienes verificación en dos pasos, AltStore te
  pedirá el código de 6 dígitos del iPhone.
- **La app no abre tras instalarla:** Ajustes → General → VPN y gestión
  de dispositivos → Confiar en tu correo.
- **La app dejó de abrir a los 7 días:** es la firma. Abre AltStore →
  **Refresh All** con la PC encendida y en el mismo WiFi.
- **Una canción pide su libro:** guarda ese libro en el panel
  "Libros sin internet" (igual que en la versión web).

## Uso personal

App de uso personal del Mariachi Guadalajara. No es para venderla ni
subirla a la tienda.

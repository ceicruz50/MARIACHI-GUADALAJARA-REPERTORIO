# Informe — Proyecto de app nativa iOS (Capacitor)

Fecha: 1 dic 2026. Proyecto en `~/workspace/libro-canciones/app-nativa/`.
Usuario: Ivan, Windows, sin Mac. Vía elegida: compilación en la nube
(GitHub Actions, runner macOS) + instalación con AltStore desde Windows.

## Qué quedó construido

- Proyecto Capacitor 7.6.11 real (`package.json`, `package-lock.json`,
  `capacitor.config.ts` con `appId com.mariachiguadalajara.repertorio`,
  nombre "REPERTORIO MARIACHI GUADALAJARA", `webDir www`, fondo negro,
  orientación libre en iPhone y iPad).
- Plataforma iOS generada con `npx cap add ios`: proyecto Xcode
  `ios/App/App.xcodeproj` + `App.xcworkspace`, `TARGETED_DEVICE_FAMILY
  1,2` (iPhone y iPad), iOS mínimo 14.0 (el iPad 9 lo cumple).
- App web copiada en `www/` desde el paquete independiente
  (v25, 1 dic 2026, con el arreglo sin internet): 751 canciones,
  6 libros, visor, pedal, setlists, modo Escenario.
  **No incluye** las variantes Violines/Trompetas/Armonías ni
  Compartir/Recibir por AirDrop, que llegaron a la app web después;
  el README explica cómo actualizar `www/` para incluirlas.
- Iconos de la app generados desde la foto de la trompeta en fondo rojo:
  los 18 tamaños que pide Xcode (20, 29, 40, 60, 76, 83.5 y 1024),
  con `Contents.json` correcto; icono maestro 1024 en
  `assets-fuente/icono-1024.png`. Pantalla de inicio negra con la
  trompeta (Splash 2732×2732).
- Workflow de GitHub Actions `.github/workflows/build-ios.yml`:
  corre en `macos-14`, instala dependencias con `npm ci`, hace
  `npx cap sync ios`, compila con `xcodebuild` SIN firmar
  (`CODE_SIGNING_ALLOWED=NO`) y publica la `.ipa` como artefacto
  (30 días). La firma la pone AltStore con el Apple ID personal.
- `README.md` con el camino completo desde Windows: GitHub → Actions
  → AltServer/AltStore → confiar en el desarrollador → renovación
  de 7 días, más la opción de pago (99 USD/año) y las ventajas nativas
  futuras.

## Verificado aquí (sin Mac)

- `npx cap sync ios` corre bien con `capacitor.config.ts` y copia la
  config y la web al proyecto iOS (ojo: hizo falta TypeScript 5.9;
  TypeScript 7.0.2 rompe el cargador del CLI de Capacitor — quedó
  fijado en `typescript@5.9` como devDependency).
- `npx tsc --noEmit` pasa sobre `capacitor.config.ts`.
- Los 18 iconos tienen las medidas exactas de su entrada en
  `Contents.json`; el icono 1024 se revisó visualmente (trompeta
  centrada, campana completa, texto dorado legible).
- La app web sirve en local (python http.server) y todos los recursos
  que referencia `index.html` existen en `www/`.
- El YAML del workflow es válido y todos los JSON del proyecto son
  válidos.

## NO verificado (hace falta Mac o iPad real)

- La compilación en Xcode (`xcodebuild`): no hay Xcode en esta
  máquina. La primera corrida de GitHub Actions dirá si compila;
  el workflow usa la receta estándar de Capacitor 7.
- Que la `.ipa` sin firmar se instale y se firme bien con AltStore
  en Windows (flujo estándar, pero sin probar con el Apple ID real).
- La app corriendo en un iPad real: apertura sin internet en nativo,
  guardado de PDF en IndexedDB dentro de WKWebView, pedal Bluetooth,
  AirDrop y pantalla completa.
- La renovación automática de 7 días con AltStore por WiFi.

## Notas

- El service worker de la versión web no corre en WKWebView y no hace
  falta: en nativo los archivos ya van dentro de la app. Su registro
  tiene `.catch()` y falla en silencio.
- Los PDF de los libros NO van en el proyecto (son ~450 MB): se
  guardan en cada iPad desde el panel "Libros sin internet", igual
  que en la versión web.
- El repo de GitHub debe ser **público** para que los minutos de
  runner macOS sean gratis e ilimitados; en repo privado el plan
  gratis da 2.000 minutos/mes (y macOS gasta 10×).

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mariachiguadalajara.repertorio',
  appName: 'REPERTORIO MARIACHI GUADALAJARA',
  webDir: 'www',
  backgroundColor: '#000000',
  ios: {
    // Fondo negro detrás del visor y respeto del área segura del iPad.
    backgroundColor: '#000000',
    contentInset: 'always',
  },
  server: {
    // En iOS la app se sirve desde el propio paquete (capacitor://localhost),
    // así que abre sin internet. El service worker de la versión web no
    // corre en WKWebView y se ignora solo (su registro tiene .catch()).
    hostname: 'localhost',
    iosScheme: 'capacitor',
    androidScheme: 'https',
  },
};

export default config;

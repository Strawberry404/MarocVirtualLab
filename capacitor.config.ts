import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ma.marocvirtuallab.app',
  appName: 'Maroc VirtualLab 3D',
  webDir: 'dist',
  backgroundColor: '#0b1020',
  plugins: {
    // Icônes claires sur les barres système sombres
    SystemBars: { style: 'DARK' },
  },
};

export default config;

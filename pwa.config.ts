
import { defineConfig } from '@/types/config';

export default defineConfig({
  manifest: {
    id: '/',
    name: 'Malayalam Stories Hub',
    short_name: 'Malayalam Stories',
    description: 'മലയാളം കഥകളും നോവലുകളും പുരാണകഥകളും',
    dir: 'auto',
    lang: 'ml',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    display: 'standalone',
    orientation: 'natural',
    scope: '/',
    start_url: '/?utm_source=homescreen',
    prefer_related_applications: false,
  },

  pwa: {
    logs: true,
  },

  oneSignal: {
    enabled: false,
    appId: '********-****-****-****-************',
    allowLocalhostAsSecureOrigin: true,
  },

  origin: 'https://malayalamstorieshub.blogspot.com',
});

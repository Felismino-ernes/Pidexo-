import type { LocaleOption, SupportedLocale } from '../types/i18n.types';

export const APP_CONFIG = {
  brandName: 'PIDEXO',
  defaultLocale: 'pt' as SupportedLocale,
  supportedLocales: [
    { code: 'pt', label: 'PT', nativeName: 'Português' },
    { code: 'en', label: 'EN', nativeName: 'English' },
    { code: 'es', label: 'ES', nativeName: 'Español' },
    { code: 'fr', label: 'FR', nativeName: 'Français' },
  ] as LocaleOption[],
  contactEmail: 'contacto@pidexo.com',
  brandAssets: {
    logoColor: '/assets/aistudio/file_000000007c0881f4be51e20733296e2c_eb481167.png',
    logoWhite: '/assets/aistudio/file_00000000215c821097d0e46e8467db11_02387836.png',
    logoDarkText: '/assets/aistudio/file_0000000012fc81f48fbed3464af37d54_a14fb889.png',
    logoDarkBgColorIcon: '/assets/aistudio/file_00000000f67481f484d2c52ada9dd3bc_7ec472c0.png',
    appIcon: '/assets/aistudio/file_00000000f3cc8210a10dc33626eb4507_0a65f6f9.png',
  },
} as const;

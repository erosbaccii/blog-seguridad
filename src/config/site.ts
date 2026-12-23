// Datos fijos del sitio que no dependen del idioma.
export const SITE = {
  author: 'Eros Santino Baccigalupi y D’Antona',
  shortName: 'Eros Baccigalupi',
  linkedin: 'https://www.linkedin.com/in/eros-santino-baccigalupi-y-d-antona-851671250/',
  github: 'https://github.com/erosbaccii',
  // Links a los repositorios de cada proyecto (null = no se muestra el botón)
  projects: {
    windowsAuditor: null as string | null,
    riskAssessment: null as string | null,
  },
} as const;

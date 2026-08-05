export const siteConfig = {
  appUrl: import.meta.env.VITE_APP_URL || 'http://127.0.0.1:8081',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://www.seudominio.com.br',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'escaleasy.plantoes@gmail.com',
  phone: import.meta.env.VITE_CONTACT_PHONE || '(41) 99665-2747',
  instagram:
    import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/escaleasy.plantoes/',
};

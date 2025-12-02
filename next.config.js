/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Tipos de formato para la imagen en la Web
    formats: ['image/avif', 'image/webp'],
    // Configuración  para poder cargar las imagenes desde strapi
    domains: ['res.cloudinary.com'],
  },
  swcMinify: true,
}

module.exports = nextConfig

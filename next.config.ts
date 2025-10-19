/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',        // 🔥 Exporta como site estático
  distDir: 'dist',         // 🔥 Define o nome da pasta de saída
  images: {
    unoptimized: true      // 🔥 Necessário para export estático
  }
}

export default nextConfig

import type { NextConfig } from 'next'

const securityHeaders = [
  {
    key: 'X-Frame-Options',
    value: 'DENY', // Impede que a página seja aberta dentro de iframes (anti-clickjacking)
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff', // Evita que o navegador tente adivinhar tipos de arquivos maliciosos
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin', // Protege dados sensíveis na URL ao sair do site
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()', // Bloqueia acesso não solicitado a hardware
  },
]

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
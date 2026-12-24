import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ChristmasGarland, ChristmasScene } from '@/components/ChristmasScene'
import { HolidayProvider } from '@/components/HolidayProvider'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Codelab João',
  description: 'Plataforma de lógica e JavaScript do Codelab João',
}

const themeInitScript = `
  try {
    var savedTheme = localStorage.getItem('codelab_joao_theme');
    var theme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
    var root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    var savedHoliday = localStorage.getItem('codelab_joao_holiday');
    var isDecember = new Date().getMonth() === 11;
    var holiday =
      savedHoliday === 'off'
        ? 'off'
        : savedHoliday === 'christmas' || isDecember
          ? 'christmas'
          : '';

    if (holiday) {
      root.setAttribute('data-holiday', holiday);
    } else {
      root.removeAttribute('data-holiday');
    }
  } catch (e) {}
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} flex min-h-dvh flex-col overflow-x-clip antialiased`}
      >
        <HolidayProvider>
          <ChristmasScene />
          <SiteHeader />
          <ChristmasGarland />
          <div className="holiday-content-pad flex min-w-0 flex-1 flex-col">
            {children}
          </div>
        </HolidayProvider>
      </body>
    </html>
  )
}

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

    var hasManual = localStorage.getItem('codelab_joao_holiday_manual') === '1';
    var savedHoliday = localStorage.getItem('codelab_joao_holiday');
    var validModes = ['christmas', 'newyear', 'neon', 'off'];
    var holiday = '';

    if (hasManual && validModes.indexOf(savedHoliday) !== -1) {
      holiday = savedHoliday === 'off' ? '' : savedHoliday;
    } else {
      var parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        hour12: false,
      }).formatToParts(new Date());

      var getPart = function (type) {
        var found = parts.find(function (p) { return p.type === type; });
        return found ? Number(found.value) : 0;
      };

      var year = getPart('year');
      var month = getPart('month');
      var day = getPart('day');
      var hour = getPart('hour');

      if (year === 2026 && month === 12 && day === 26 && hour >= 21) {
        holiday = 'newyear';
      } else if (month === 12 && day >= 1 && day <= 26) {
        holiday = 'christmas';
      } else if ((month === 12 && day >= 27) || (month === 1 && day <= 7)) {
        holiday = 'newyear';
      }
    }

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

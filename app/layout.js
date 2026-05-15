export const metadata = {
  title: 'ART Tool',
  description: 'Interaktywna ankieta',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}

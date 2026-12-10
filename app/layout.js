import './globals.css';

export const metadata = { title: 'Sahil Dharmameher – AI & ML Engineer' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;600;800&display=swap" rel="stylesheet" />
      </head>
      <body className="ld" suppressHydrationWarning>{children}</body>
    </html>
  );
}

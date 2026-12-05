import Script from "next/script";
import "./globals.css";

export const metadata = {
  title: "Dinopianito | El juego donde siempre ganás",
  icons: { icon: "/assets/img/favicon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
        {/* Order matters: main.js needs jQuery and CreateJS. */}
        <Script
          src="https://code.jquery.com/jquery-3.2.1.min.js"
          integrity="sha256-hwg4gsxgFZhOsEEamdOYGBf13FyQuiTwlAQgxVSNgt4="
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
        <Script
          src="https://code.createjs.com/createjs-2015.11.26.min.js"
          strategy="beforeInteractive"
        />
        <Script src="/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

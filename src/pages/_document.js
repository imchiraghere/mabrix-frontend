import { Html, Head, Main, NextScript } from "next/document";

export default function MyDocument() {
  return (
    <Html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <Head>
        <meta name="theme-color" content="#0c1033" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="apple-touch-icon" href="/assets/images/logo/mabrix-logo.png" />
      </Head>
      <body className="antialiased bg-white text-slate-900">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

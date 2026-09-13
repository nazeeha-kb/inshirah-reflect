import { Cormorant_Garamond, Inter, Patrick_Hand, Instrument_Serif, Caveat, IBM_Plex_Sans_Arabic, Noto_Naskh_Arabic } from "next/font/google";
import Script from "next/script";
import { UISettingsProvider } from "@/components/UISettingsProvider";
import { AuthProvider } from "@/components/AuthProvider";
import AuthModal from "@/components/AuthModal";
import SiteFooter from "@/components/SiteFooter";
import AppToaster from "@/components/AppToaster";
import { LANGUAGE_STORAGE_KEY } from "@/lib/i18n/constants";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const numberFont = Instrument_Serif({
  variable: "--number-font",
  subsets: ["latin"],
  weight: ["400"],
});

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const writingFont = Patrick_Hand({
  variable: "--font-writing",
  subsets: ["latin"],
  weight: "400",
});

const caveatFont = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const arabicUiFont = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic-ui",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
});

const arabicDisplayFont = Noto_Naskh_Arabic({
  variable: "--font-arabic-display",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Quran Reflect",
  description: "A calm space to reflect on Quranic guidance.",
  icons: {
    icon: "/icon.svg",
  },
};

const localeBootScript = `
(function () {
  try {
    var key = ${JSON.stringify(LANGUAGE_STORAGE_KEY)};
    var stored = localStorage.getItem(key);
    var locale = stored === "ar" || stored === "en" ? stored : "en";
    var html = document.documentElement;
    html.lang = locale === "ar" ? "ar" : "en";
    html.dir = locale === "ar" ? "rtl" : "ltr";
    html.dataset.locale = locale;
    html.classList.toggle("lang-ar", locale === "ar");
    html.classList.toggle("lang-en", locale === "en");
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${headingFont.variable} ${bodyFont.variable} ${writingFont.variable} ${numberFont.variable} ${caveatFont.variable} ${arabicUiFont.variable} ${arabicDisplayFont.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript }} />
      </head>
      <body suppressHydrationWarning className="flex min-h-full flex-col overflow-x-hidden bg-stone-50 text-slate-900">
        <UISettingsProvider>
          <AuthProvider>
            <div className="flex min-h-full flex-1 flex-col">
              {children}
              <SiteFooter />
            </div>
            <AuthModal />
            <AppToaster />
          </AuthProvider>
        </UISettingsProvider>
        <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />
      </body>
    </html>
  );
}

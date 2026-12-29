// Next.js
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";

// Third-party
import { GoogleAnalytics } from "@next/third-parties/google";

// Components
import MotionProvider from "@/components/MotionProvider";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

// Utils & Configs
import {
  DEFAULT_LOCALE,
  HREFLANG_BY_LOCALE,
  LOCALES,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  OG_LOCALE_BY_LOCALE,
  SITE_URL,
  isLocale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

import "../globals.css";

type LangLayoutProps = LayoutProps<"/[lang]">;

// 預先產生全部語系靜態頁
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export const dynamicParams = false;

// 注入預設 metadataBase
export const generateMetadata = async (
  props: LangLayoutProps,
): Promise<Metadata> => {
  const { lang } = await props.params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const dictionary = await getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: dictionary.meta.homeTitle,
    description: dictionary.meta.homeDescription,
    openGraph: {
      type: "website",
      siteName: dictionary.meta.siteName,
      locale: OG_LOCALE_BY_LOCALE[locale],
      title: dictionary.meta.homeTitle,
      description: dictionary.meta.homeDescription,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: dictionary.meta.siteName,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.meta.homeTitle,
      description: dictionary.meta.homeDescription,
      images: [OG_IMAGE_PATH],
    },
  };
};

// 語系根布局：html lang、導覽、頁尾、AdSense 與 Google Analytics
const LangLayout = async (props: LangLayoutProps) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang={HREFLANG_BY_LOCALE[lang]}>
      <body className="flex min-h-full flex-col bg-white text-neutral-900">
        {adsenseClientId ? (
          <Script
            id="adsense-script"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        ) : null}
        <MotionProvider>
          <SiteHeader locale={lang} dictionary={dictionary} />
          <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6">
            {props.children}
          </div>
          <SiteFooter locale={lang} dictionary={dictionary} />
        </MotionProvider>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
};

export default LangLayout;

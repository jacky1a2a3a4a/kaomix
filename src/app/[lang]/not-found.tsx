// Next.js
import Link from "next/link";

// Utils & Configs
import { DEFAULT_LOCALE, getLocalizedPath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

// 語系路由下的 404 畫面
const NotFound = async () => {
  const dictionary = await getDictionary(DEFAULT_LOCALE);

  return (
    <main className="border border-neutral-300 p-4">
      <h1 className="text-xl font-semibold">{dictionary.notFound.title}</h1>
      <p className="mt-2 text-sm text-neutral-600">{dictionary.notFound.body}</p>
      <Link
        href={getLocalizedPath(DEFAULT_LOCALE)}
        className="mt-4 inline-block underline"
      >
        {dictionary.notFound.home}
      </Link>
    </main>
  );
};

export default NotFound;

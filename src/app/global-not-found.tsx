// Next.js
import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | KaoPop",
  description: "This page does not exist.",
};

// 未匹配路由的全域 404
const GlobalNotFound = () => (
  <html lang="en">
    <body className="bg-white p-6 text-neutral-900">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-neutral-600">This page does not exist.</p>
      <Link href="/en" className="mt-4 inline-block underline">
        Back to home
      </Link>
    </body>
  </html>
);

export default GlobalNotFound;

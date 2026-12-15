import type { Metadata, Viewport } from 'next';
import { Caprasimo, Figtree } from 'next/font/google';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
});

// 見出し用。単一ウェイト（400）の欧文専用フォントで、日本語はフォールバックに落ちる。
const caprasimo = Caprasimo({
  variable: '--font-caprasimo',
  weight: '400',
  subsets: ['latin'],
});

const DESCRIPTION = '冷凍食品ブランド「旬をすぐに」のパッケージQRからクーポンコードをまとめて取り出す非公式ツールです。';

export const metadata: Metadata = {
  // metadataBase が無いと canonical と OGP の URL が相対のままになり、
  // クローラやSNS側で解決できない。
  metadataBase: new URL(siteConfig.siteUrl),
  title: '旬パス',
  description: DESCRIPTION,
  // トップだけは '/' を metadataBase 基準で解決すると末尾スラッシュ付き
  // (https://seizu.dev/shunpass/) になり、Next が末尾スラッシュなしへ転送する URL を
  // canonical に指してしまう。sitemap と同じ末尾スラッシュなしの絶対 URL を直接渡す。
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    type: 'website',
    siteName: '旬パス',
    locale: 'ja_JP',
    url: siteConfig.siteUrl,
    title: '旬パス',
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: '旬パス',
    description: DESCRIPTION,
  },
  // Search Console の所有権確認（HTMLタグ方式）。未設定なら meta ごと出ない。
  verification: siteConfig.googleSiteVerification
    ? { google: siteConfig.googleSiteVerification }
    : undefined,
};

// 下部固定バーの padding に env(safe-area-inset-bottom) を使うため、
// viewportFit: 'cover' を指定する。これが無いと iOS で inset が常に 0 になる。
export const viewport: Viewport = {
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${figtree.variable} ${caprasimo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}

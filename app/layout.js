import "./globals.css";

const siteName = "ステーキマンsteakman｜沖縄本部町 ステーキ ランチ・ディナー";
const description =
  "沖縄県本部町大浜のステーキ店、ステーキマンsteakman。ランチからディナーまで11:00〜21:00営業。住所、電話番号、アクセス、店舗情報をご案内します。";

export const metadata = {
  metadataBase: new URL("https://steakman-okinawa-motobu.vercel.app"),
  title: siteName,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteName,
    description,
    url: "/",
    siteName,
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: siteName,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Inter({ variable: "--font-sans-app", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--font-display-app", subsets: ["latin"] });

export const metadata = {
  title: "Dawood Waheed — Android & Full Stack Developer",
  description:
    "Portfolio of Dawood Waheed: Android developer (Kotlin, Jetpack Compose) with AI-powered apps on Google Play, full stack developer (Next.js, Node.js) and specialist in accounting software for marts, pharmaceutical and electrical businesses.",
};

export const viewport = { themeColor: "#07131b" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}

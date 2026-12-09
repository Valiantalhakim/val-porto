import GlobalBackground from "@/components/layout/GlobalBackground";
import ScrollReveal from "@/components/layout/ScrollReveal";
import "./globals.css";
import "@/components/layout/ScrollReveal.css";

const title = "Valiant Althaf | Portfolio";
const description =
  "Explore Valiant Althaf Alhakim’s software engineering portfolio, featuring full-stack web development, Flutter apps, and test automation.";

export const metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="relative min-h-full overflow-x-hidden bg-black">
        <GlobalBackground />
        <ScrollReveal />
        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

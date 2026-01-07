import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Adekvat Legal - Strategic Insights",
  description: "Legal certainty in a volatile world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body
        className="antialiased bg-[#051c2c] text-white selection:bg-[#0051e9] selection:text-white font-sans"
      >
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

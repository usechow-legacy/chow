import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import "@repo/ui/dist/index.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://app.usechow.com"),
  title: "Chow",
  description: "Chow is a BaaS platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={twMerge(
          poppins.className,
          "no-scrollbar h-screen bg-primary text-white selection:bg-tertiary/80 selection:text-white",
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="hidden w-full h-screen lg:block">{children}</div>
        </ThemeProvider>
        <div className="flex flex-col items-center justify-center w-full h-full space-y-4 lg:hidden">
          <Image src="/logo.jpg" alt="Project Cover" width={32} height={32} className="cursor-pointer" />

          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="font-medium">Mobile device detected</h2>
            <p>
              Currently, we don&apos;t support mobile devices. <br /> Please visit Chow from a desktop browser.
            </p>
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}

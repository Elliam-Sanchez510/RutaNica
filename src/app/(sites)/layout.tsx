import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { Navbar } from "./navbar/nabvar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={cn("min-h-screen", inter.variable)}>
      <Navbar />
      {children}
    </div>
  );
}

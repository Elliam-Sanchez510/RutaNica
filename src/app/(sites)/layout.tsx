import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { Navbar } from "./navbar/nabvar";
import { UserThemeProvider } from "@/components/UserThemeProvider";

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
    <UserThemeProvider className={cn(inter.variable)}>
      <Navbar />
      {children}
    </UserThemeProvider>
  );
}

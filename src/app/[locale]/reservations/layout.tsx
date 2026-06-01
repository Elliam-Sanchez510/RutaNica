import { UserThemeProvider } from "@/components/UserThemeProvider";
import { Navbar } from "../(sites)/navbar/nabvar";

export default function ReservationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UserThemeProvider>
      <Navbar />
      {children}
    </UserThemeProvider>
  );
}


import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { ToastContainer } from "react-toastify/unstyled";

import ClientLayoutProvider from "../../components/partial/ClientLayoutSelector";

export const metadata: Metadata = {
  title: "",
  description: "  ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body
        suppressHydrationWarning
        className={"overflow-x-hidden select-none bg-background text-foreground"}
      >
        <ToastContainer />

        <ClientLayoutProvider>{children}</ClientLayoutProvider>
      </body>
    </html>
  );
}
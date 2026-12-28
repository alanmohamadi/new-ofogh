// "use client"

import Footer from "../ui/footer";
import Header from "../ui/Header";

interface RootLayoutProps {
  children: React.ReactNode;
}

export interface SocialItem {
  id: number;
  title: string;
  socialId: string;
  link: string;
  base64Image: string;
  isFooter: boolean;
  isSideMenu: boolean;
}

export interface SocialResponse {
  social?: SocialItem[];
  error?: string | null;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

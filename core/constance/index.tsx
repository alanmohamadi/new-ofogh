import { Clock8, LucideIcon, Mail, MapPin, Phone } from "lucide-react";

interface NavType {
  id: number;
  link: string;
  label: string;
}
export const navItems: NavType[] = [
  { id: 1, link: "/", label: "خانه" },
  { id: 2, link: "/courses", label: "دوره ها" },
  { id: 3, link: "/exam", label: "تعیین سطح" },
  { id: 4, link: "/articles", label: "مقالات" },
  { id: 5, link: "/aboutUs", label: "درباره ما" },
  { id: 6, link: "/contactUs", label: "تماس" },
];

interface SocialMediaType {
  id: number;
  link: string;
  icon: string;
}
export const socialMedia: SocialMediaType[] = [
  { id: 1, link: "/", icon: "/icons/linkedin.svg" },
  { id: 2, link: "/", icon: "/icons/instagram.svg" },
  { id: 3, link: "/", icon: "/icons/whatsapp.svg" },
  { id: 4, link: "/", icon: "/icons/telegram.svg" },
];

interface LinksType {
  id: number;
  href?: string;
  icon?: LucideIcon;
  link: string;
}
interface FastLinksType {
  id: number;
  title: string;
  links: LinksType[];
}
export const fastLinks: FastLinksType[] = [
  {
    id: 1,
    title: "دسترسی سریع",
    links: [
      { id: 1, link: "خانه", href: "/" },
      { id: 2, link: "آزمون تعیین سطح", href: "/exam" },
      { id: 3, link: "مقالات", href: "/articles" },
      { id: 4, link: "درباره ما", href: "/aboutUs" },
      { id: 5, link: "تماس", href: "/contactUs" },
    ],
  },
  {
    id: 2,
    title: "ورود",
    links: [
      { id: 1, link: "پورتال کارآموز", href: "" },
      { id: 2, link: "پنل مدرسان", href: "" },
      { id: 3, link: "ورود کاربران", href: "" },
    ],
  },
  {
    id: 3,
    title: "ارتباط با ما",
    links: [
      { id: 1, link: "۰۸۷-۳۳۶۶۱۵۵۳", icon: Phone },
      { id: 2, link: "parsasoli.77@gmail.com", icon: Mail },
      { id: 3, link: "شنبه تا پنجشنبه ساعت ۷:۳۰ تا ۹", icon: Clock8 },
      {
        id: 4,
        link: "سنندج خیابان جام جم بالاتر از اداره کار نرسیده به صدا و سیما جنب ژینر مارکت مجتمع آموزشی افق",
        icon: MapPin,
      },
    ],
  },
];

interface FooterIconsType {
  id: number;
  icon: string;
  className: string;
}
export const footerIcons: FooterIconsType[] = [
  {
    id: 1,
    icon: "/icons/figma.svg",
    className: "animate-[float-up_4s_ease-in-out_infinite] lg:w-20 lg:h-20",
  },
  {
    id: 2,
    icon: "/icons/vsCode.svg",
    className: "animate-[float-left_5s_ease-in-out_infinite] lg:w-18 lg:h-18",
  },
  {
    id: 3,
    icon: "/icons/powerPoint.svg",
    className: "animate-[float-down_4.5s_ease-in-out_infinite] lg:w-20 lg:h-20",
  },
  {
    id: 4,
    icon: "/icons/exel.svg",
    className:
      "animate-[float-diagonal_5s_ease-in-out_infinite] lg:w-18 lg:h-18",
  },
  {
    id: 5,
    icon: "/icons/windows.svg",
    className: "animate-[float-right_4s_ease-in-out_infinite] lg:w-20 lg:h-20",
  },
  {
    id: 6,
    icon: "/icons/js.svg",
    className: "animate-[float-down_5s_ease-in-out_infinite] lg:w-18 lg:h-18",
  },
  {
    id: 7,
    icon: "/icons/word.svg",
    className:
      "animate-[float-right_4.5s_ease-in-out_infinite] lg:w-20 lg:h-20",
  },
  {
    id: 8,
    icon: "/icons/nodejs.svg",
    className: "animate-[float-up_5s_ease-in-out_infinite] lg:w-18 lg:h-18",
  },
  {
    id: 9,
    icon: "/icons/nextjs.svg",
    className: "animate-[float-left_4s_ease-in-out_infinite] lg:w-20 lg:h-20",
  },
];

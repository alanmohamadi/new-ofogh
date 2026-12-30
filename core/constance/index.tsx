import {
  BookOpenText,
  BriefcaseBusiness,
  Clock8,
  LayersArrowUp,
  LucideIcon,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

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

interface IntroTextType {
  id: number;
  icon: LucideIcon;
  title: string;
}
export const introText: IntroTextType[] = [
  { id: 1, icon: BookOpenText, title: "یادگیری پروژه محور" },
  { id: 2, icon: BriefcaseBusiness, title: "آموزش های متناسب با بازار کار" },
  { id: 3, icon: LayersArrowUp, title: "از مقدماتی تا حرفه ای" },
];

interface IntroShapesType {
  id: number;
  text?: string;
  className: string;
  bg: string;
}
export const introShape: IntroShapesType[] = [
  {
    id: 1,
    text: "۱۰ مدرس",
    className:
      "animate-[float-down_5s_ease-in-out_infinite] lg:w-30 lg:h-30 lg:left-10 lg:top-8",
    bg: "bg-primary-500 ",
  },
  {
    id: 2,
    text: "۲۵ سال تجربه",
    className:
      "animate-[float-diagonal_5s_ease-in-out_infinite] lg:w-40 lg:h-40 lg:-bottom-5 left-5",
    bg: "bg-[#5BAFDD]",
  },
  {
    id: 3,
    text: "۱۰۳ هنرجو",
    className:
      "animate-[float-right_4s_ease-in-out_infinite] lg:w-27 lg:h-27 lg:bottom-10 right-15",
    bg: "bg-secondary-500",
  },
  {
    id: 4,
    className: "lg:w-10 lg:h-10 lg:right-13 lg:top-5",
    bg: "bg-[#BC87B1]",
  },
  {
    id: 5,
    className: "lg:w-6 lg:h-6 lg:left-0 lg:top-1/2",
    bg: "bg-accent-coral",
  },
  {
    id: 6,
    className: "lg:w-6 lg:h-6 lg:left-1/2 lg:-bottom-20",
    bg: "bg-accent-blue",
  },
  {
    id: 7,
    className: "lg:w-8 lg:h-8 lg:right-0 lg:-bottom-10",
    bg: "bg-accent-purple",
  },
  {
    id: 8,
    className: "lg:w-5 lg:h-5 lg:right-0 lg:top-1/2",
    bg: "bg-accent-green",
  },
];

interface CoursesTapeType {
  id: number;
  text: string;
  icon: string;
}
export const tape: CoursesTapeType[] = [
  { id: 1, text: "JavaScript", icon: "/icons/jsTape.svg" },
  { id: 2, text: "طراحی وب", icon: "/icons/codingTape.svg" },
  { id: 3, text: "CSS", icon: "/icons/cssTape.svg" },
  { id: 4, text: "HTML", icon: "/icons/htmlTape.svg" },
  { id: 5, text: "ICDL", icon: "/icons/icdlTape.svg" },
  { id: 6, text: "Figma", icon: "/icons/figmaTape.svg" },
  { id: 7, text: "Nodejs", icon: "/icons/nodejsTape.svg" },
  { id: 8, text: "Nextjs", icon: "/icons/nextjsTape.svg" },
  { id: 9, text: "TypeScript", icon: "/icons/tsTape.svg" },
  { id: 10, text: "React", icon: "/icons/react.svg" },
  { id: 11, text: "حسابداری", icon: "/icons/calcTape.svg" },
  { id: 12, text: "SQL", icon: "/icons/sqlTape.svg" },
];

interface CourseNeed {
  id: number;
  courseName: string;
  level: string;
}

export interface CoursesType {
  id: number;
  title: string;
  img: string;
  desc: string;
  teacher: string;
  oldPrice: string;
  newPrice: string;
  about: string;
  session: string;
  time: string;
  status: string;
  longDesc: string;
  needed: CourseNeed[];
  outcomes: Array<string>;
}

export const courses: CoursesType[] = [
  {
    id: 1,
    img: "/images/nextCourse.webp",
    title: "بوت کمپ Nextjs",
    desc: "طراحی رابط‌های کاربری مدرن",
    teacher: "پارسا سلیمان نیا",
    oldPrice: "۱۳,۶۵۰,۰۰۰",
    newPrice: "۱۰,۰۰۰,۰۰۰",
    about:
      "توی این دوره قراره با دنیای Next.js آشنا بشی و یاد بگیری چطور وب‌سایت‌هایی مدرن، سریع و بهینه بسازی. از مفاهیم پایه تا تکنیک‌های پیشرفته رو قدم‌به‌قدم یاد می‌گیری و در نهایت می‌تونی دانسته‌هات رو در قالب یک پروژه واقعی پیاده‌سازی کنی.",
    session: "۲۰ جلسه",
    time: "۶۰ ساعت",
    status: "باز",
    longDesc:
      "Next.js یکی از قدرتمندترین فریم‌ورک‌های مبتنی بر React است که برای توسعه وب‌سایت‌ها و اپلیکیشن‌های مدرن، سریع و مقیاس‌پذیر استفاده می‌شود. این فریم‌ورک با فراهم کردن ابزارها و قابلیت‌های پیشرفته، فرآیند توسعه وب را ساده‌تر کرده و به برنامه‌نویسان کمک می‌کند تجربه کاربری بهتر، عملکرد بالاتر و ساختار بهینه‌تری ایجاد کنند.",
    outcomes: [
      "توانایی طراحی و توسعه وب‌سایت‌های مدرن",
      "ساخت کامپوننت‌های قابل استفاده مجدد",
      "آمادگی برای ورود به بازار کار فرانت‌اند",
      "آشنایی با اصول توسعه حرفه‌ای وب",
      "پیاده‌سازی وب‌سایت‌های سریع و SEO پسند",
    ],
    needed: [
      { id: 1, courseName: "HTML", level: "پیشرفته" },
      { id: 2, courseName: "CSS", level: "پیشرفته" },
      { id: 3, courseName: "JavaScript", level: "پیشرفته" },
      { id: 4, courseName: "React", level: "متوسط" },
      { id: 5, courseName: "Tailwind CSS", level: "مقدماتی" },
    ],
  },
  {
    id: 2,
    img: "/images/reactCourse.webp",
    title: "بوت کمپ React",
    desc: "توسعه رابط‌های کاربری تعاملی و حرفه‌ای",
    teacher: "پارسا سلیمان نیا",
    oldPrice: "۱۲,۵۰۰,۰۰۰",
    newPrice: "۹,۰۰۰,۰۰۰",
    about:
      "توی این دوره قراره وارد دنیای React بشی و یاد بگیری چطور رابط‌های کاربری پویا و تعاملی طراحی کنی. با مفاهیم اصلی React، مدیریت داده‌ها و ساخت کامپوننت‌های حرفه‌ای آشنا می‌شی و در نهایت یک پروژه کاربردی رو از صفر تا صد پیاده‌سازی می‌کنی.",
    session: "۱۸ جلسه",
    time: "۵۴ ساعت",
    status: "باز",
    longDesc:
      "React یک کتابخانه قدرتمند جاوااسکریپتی برای ساخت رابط‌های کاربری مدرن و تعاملی است. با استفاده از معماری کامپوننت‌محور React می‌توان بخش‌های مختلف یک وب‌سایت را به‌صورت مستقل توسعه داد و با مدیریت بهینه وضعیت برنامه، تجربه کاربری سریع و روانی ایجاد کرد.",
    outcomes: [
      "تسلط بر مفاهیم اصلی کتابخانه React",
      "طراحی رابط‌های کاربری پویا و تعاملی",
      "ساخت کامپوننت‌های قابل استفاده مجدد",
      "مدیریت State و Props در پروژه‌ها",
      "کار با React Hooks و Context API",
      "پیاده‌سازی یک پروژه واقعی با React",
    ],
    needed: [
      { id: 1, courseName: "HTML", level: "متوسط" },
      { id: 2, courseName: "CSS", level: "متوسط" },
      { id: 3, courseName: "JavaScript", level: "پیشرفته" },
    ],
  },
  {
    id: 3,
    img: "/images/webDesignCourse.webp",
    title: "طراحی وب مقدماتی",
    desc: "شروع مسیر طراحی و توسعه وب",
    teacher: "مریم احمدی",
    oldPrice: "۷,۵۰۰,۰۰۰",
    newPrice: "۵,۵۰۰,۰۰۰",
    about:
      "اگه دوست داری وارد دنیای طراحی وب بشی، این دوره نقطه شروع مناسبیه. از آشنایی با ساختار صفحات وب شروع می‌کنی و قدم‌به‌قدم یاد می‌گیری چطور با HTML و CSS صفحات زیبا و استاندارد طراحی کنی.",
    session: "۱۵ جلسه",
    time: "۴۵ ساعت",
    status: "باز",
    longDesc:
      "طراحی وب یکی از مهارت‌های پرکاربرد در دنیای دیجیتال است. در این دوره با اصول اولیه توسعه صفحات وب آشنا می‌شوی و یاد می‌گیری چطور با استفاده از HTML و CSS ساختار و ظاهر وب‌سایت‌ها را طراحی کنی. تمرکز دوره بر یادگیری عملی و اجرای پروژه‌های ساده و کاربردی است.",
    outcomes: [
      "آشنایی با ساختار صفحات وب",
      "تسلط بر تگ‌های کاربردی HTML",
      "طراحی صفحات با CSS",
      "آشنایی با Flexbox و Grid",
      "ساخت صفحات وب واکنش‌گرا",
      "پیاده‌سازی اولین وب‌سایت شخصی",
    ],
    needed: [
      { id: 1, courseName: "آشنایی با کامپیوتر", level: "مقدماتی" },
      { id: 2, courseName: "مهارت کار با اینترنت", level: "مقدماتی" },
    ],
  },
  {
    id: 4,
    img: "/images/icdlCourse.webp",
    title: "ICDL",
    desc: "آموزش مهارت‌های هفت‌گانه کامپیوتر",
    teacher: "زهرا محمدی",
    oldPrice: "۵,۰۰۰,۰۰۰",
    newPrice: "۳,۸۰۰,۰۰۰",
    about:
      "توی این دوره با مهارت‌های اصلی کار با کامپیوتر آشنا می‌شی و یاد می‌گیری چطور از نرم‌افزارهای کاربردی مثل Word، Excel و PowerPoint به شکل حرفه‌ای استفاده کنی. این دوره برای افرادی مناسبه که می‌خوان مهارت‌های دیجیتال خودشون رو تقویت کنن.",
    session: "۲۰ جلسه",
    time: "۴۰ ساعت",
    status: "باز",
    longDesc:
      "ICDL مجموعه‌ای از مهارت‌های کاربردی در حوزه فناوری اطلاعات است که به افراد کمک می‌کند با کامپیوتر و نرم‌افزارهای اداری به‌صورت اصولی کار کنند. در این دوره مهارت‌های هفت‌گانه شامل مفاهیم پایه فناوری اطلاعات، کار با سیستم‌عامل، اینترنت و نرم‌افزارهای Word، Excel، Access و PowerPoint آموزش داده می‌شود.",
    outcomes: [
      "تسلط بر مهارت‌های هفت‌گانه کامپیوتر",
      "کار حرفه‌ای با نرم‌افزار Word",
      "ساخت جدول و محاسبات در Excel",
      "طراحی ارائه‌های حرفه‌ای با PowerPoint",
      "مدیریت فایل‌ها و پوشه‌ها در ویندوز",
      "استفاده اصولی از اینترنت و ایمیل",
    ],
    needed: [
      { id: 1, courseName: "آشنایی اولیه با کامپیوتر", level: "مقدماتی" },
    ],
  },
  {
    id: 5,
    img: "/images/javascriptCourse.webp",
    title: "جاوااسکریپت",
    desc: "برنامه‌نویسی و ایجاد تعامل در وب",
    teacher: "پارسا سلیمان نیا",
    oldPrice: "۸,۵۰۰,۰۰۰",
    newPrice: "۶,۵۰۰,۰۰۰",
    about:
      "توی این دوره قراره با زبان JavaScript آشنا بشی و یاد بگیری چطور به صفحات وب جان ببخشی. از مفاهیم پایه برنامه‌نویسی شروع می‌کنی و به‌مرور با مفاهیم پیشرفته‌تر و کاربردهای واقعی جاوااسکریپت آشنا می‌شی.",
    session: "۱۶ جلسه",
    time: "۴۸ ساعت",
    status: "باز",
    longDesc:
      "JavaScript یکی از مهم‌ترین زبان‌های برنامه‌نویسی در توسعه وب است که امکان ایجاد صفحات تعاملی و پویا را فراهم می‌کند. در این دوره با مفاهیم پایه و پیشرفته این زبان، نحوه مدیریت داده‌ها، کار با DOM، رویدادها، توابع و قابلیت‌های مدرن ES6 آشنا می‌شوی و مهارت لازم برای توسعه پروژه‌های واقعی را کسب می‌کنی.",
    outcomes: [
      "تسلط بر مفاهیم پایه برنامه‌نویسی",
      "درک متغیرها، توابع و ساختارهای داده",
      "کار با DOM و مدیریت رویدادها",
      "آشنایی با مفاهیم ES6 و نسخه‌های جدید",
      "کار با API و دریافت اطلاعات از سرور",
      "ساخت پروژه‌های تعاملی با JavaScript",
    ],
    needed: [
      { id: 1, courseName: "HTML", level: "مقدماتی" },
      { id: 2, courseName: "CSS", level: "مقدماتی" },
    ],
  },
  {
    id: 6,
    img: "/images/autocadCourse.webp",
    title: "اتوکد",
    desc: "طراحی نقشه‌های فنی و مهندسی",
    teacher: "علی رضایی",
    oldPrice: "۹,۰۰۰,۰۰۰",
    newPrice: "۷,۰۰۰,۰۰۰",
    about:
      "توی این دوره با نرم‌افزار AutoCAD آشنا می‌شی و یاد می‌گیری چطور نقشه‌های دقیق و استاندارد ترسیم کنی. از ابزارهای اولیه شروع می‌کنی و قدم‌به‌قدم به سراغ دستورات پیشرفته‌تر و طراحی پروژه‌های کاربردی می‌ری.",
    session: "۱۸ جلسه",
    time: "۵۴ ساعت",
    status: "بسته",
    longDesc:
      "AutoCAD یکی از پرکاربردترین نرم‌افزارهای طراحی به کمک کامپیوتر است که در رشته‌های معماری، عمران، مکانیک و سایر حوزه‌های مهندسی مورد استفاده قرار می‌گیرد. این دوره با هدف آموزش اصول ترسیم دوبعدی، مدیریت لایه‌ها، اندازه‌گذاری و آماده‌سازی نقشه‌های فنی برگزار می‌شود.",
    outcomes: [
      "آشنایی با محیط نرم‌افزار AutoCAD",
      "تسلط بر ابزارهای ترسیم دوبعدی",
      "استفاده از دستورات ویرایش نقشه",
      "مدیریت لایه‌ها و تنظیمات ترسیم",
      "اندازه‌گذاری و درج توضیحات فنی",
      "آماده‌سازی و خروجی گرفتن از نقشه‌ها",
    ],
    needed: [
      { id: 1, courseName: "آشنایی با کامپیوتر", level: "مقدماتی" },
      { id: 2, courseName: "اصول نقشه‌خوانی", level: "مقدماتی" },
    ],
  },
];

interface CategoryType {
  id: number;
  category: string;
  bgAccent: string;
  textAccent: string;
  secBg: string;
  courses: string;
}
export const categories: CategoryType[] = [
  {
    id: 1,
    category: "طراحی وب",
    textAccent: "text-accent-purple",
    secBg: "bg-accent-purple",
    bgAccent: "bg-accent-purple-light ",
    courses: "۸ دوره فعال",
  },
  {
    id: 2,
    category: "UI /UX",
    textAccent: "text-accent-blue",
    secBg: "bg-accent-blue",
    bgAccent: "bg-accent-blue-light",
    courses: "۶ دوره فعال",
  },
  {
    id: 3,
    category: "هوش مصنوعی",
    textAccent: "text-accent-coral",
    secBg: "bg-accent-coral",
    bgAccent: "bg-accent-coral-light",
    courses: "۵ دوره فعال",
  },
  {
    id: 4,
    category: "برنامه نویسی بک اند",
    textAccent: "text-accent-cyan",
    secBg: "bg-accent-cyan",
    bgAccent: "bg-accent-cyan-light",
    courses: "۴ دوره فعال",
  },
  {
    id: 5,
    category: "گرافیک و طراحی",
    textAccent: "text-accent-amber",
    secBg: "bg-accent-amber",
    bgAccent: "bg-accent-amber-light",
    courses: "۲ دوره فعال",
  },
  {
    id: 6,
    category: "امنیت و شبکه",
    textAccent: "text-accent-green",
    secBg: "bg-accent-green",
    bgAccent: "bg-accent-green-light",
    courses: "۱ دوره فعال",
  },
];

interface WhyUsCardType {
  id: number;
  icon: string;
  title: string;
  desc: string;
}
export const whyUsCard: WhyUsCardType[] = [
  {
    id: 1,
    icon: "/icons/card1.svg",
    title: "پورتال اختصاصی",
    desc: "برنامه، اقساط، رسیدها و پیام به استاد، در یک اپ برای شما.",
  },
  {
    id: 2,
    icon: "/icons/card2.svg",
    title: "مدرک پایان دوره",
    desc: "در پایان دوره، گواهی پایان دوره بین المللی دریافت می‌کنید.",
  },
  {
    id: 3,
    icon: "/icons/card3.svg",
    title: "اساتید جوان و با تجربه",
    desc: "اساتید پرشور با تجربه کاری های واقعی در مراکز معتبر",
  },
  {
    id: 4,
    icon: "/icons/card4.svg",
    title: "کلاس های کم جمعیت",
    desc: "ظرفیت محدود هر کلاس یعنی توجه بیشتر مدرس به هر هنرجو.",
  },
];

interface LoginSteps {
  id: number;
  step: string;
  title: string;
  desc: string;
  bg: string;
}
export const loginSteps: LoginSteps[] = [
  {
    id: 1,
    step: "۰۱",
    title: "فرم رو پر کن",
    desc: "نام، شماره موبایل و دوره‌ی مورد نظرت را ثبت کن؛ کمتر از یک دقیقه طول می‌کشد.",
    bg: "bg-accent-coral",
  },
  {
    id: 2,
    step: "۰۲",
    title: "مشاوره بگیر",
    desc: "همکاران ما تماس می‌گیرند و بهترین کلاس و زمان را پیشنهاد می‌دهند.",
    bg: "bg-accent-purple",
  },
  {
    id: 3,
    step: "۰۳",
    title: "کلاستو شروع کن",
    desc: "پس از نهایی شدن ثبت‌نام، به پورتال کارآموزان وارد می‌شوی و کلاس‌ها را شروع می‌کنی.",
    bg: "bg-accent-amber",
  },
];

export interface FaqType {
  id: number;
  question: string;
  answer: string;
}
export const faqItems: FaqType[] = [
  {
    id: 1,
    question: "ثبت‌نام چطور انجام می‌شود؟",
    answer:
      "فرم ثبت‌نام آنلاین را پر کنید؛ همکاران ما برای تعیین کلاس، زمان و نحوه‌ی پرداخت با شما تماس می‌گیرند. پس از آن حساب کاربری شما در پورتال کارآموزان ساخته می‌شود.",
  },
  {
    id: 2,
    question: "شهریه به‌صورت اقساطی هم پرداخت می‌شود؟",
    answer:
      "بله. بسته به دوره، امکان پرداخت اقساطی وجود دارد و برنامه‌ی اقساط هنگام ثبت‌نام مشخص می‌شود.",
  },
  {
    id: 3,
    question: "آموزشگاه فنی و حرفه‌ای افق چه دوره‌هایی دارد؟",
    answer:
      "آموزش برنامه‌نویسی، ICDL (مهارت‌های هفت‌گانه) و سایر دوره‌های فنی و حرفه‌ای به‌صورت گروهی و خصوصی، با امکان ثبت‌نام آنلاین و پرداخت اقساطی.",
  },
  {
    id: 4,
    question: "در پایان دوره مدرک می‌دهید؟",
    answer:
      "در پایان دوره، مدرک پایان دوره ارائه می‌شود. جزئیات مدرک هر دوره در صفحه‌ی همان دوره یا هنگام مشاوره توضیح داده می‌شود.",
  },
  {
    id: 5,
    question: "می‌توانم کلاس خصوصی بگیرم؟",
    answer:
      "بله. برای کلاس خصوصی، هزینه به‌صورت جلسه‌ای محاسبه می‌شود؛ کافی است در فرم ثبت‌نام یا تماس، نیازتان را بگویید.",
  },
  {
    id: 6,
    question: "بعد از ثبت‌نام چگونه برنامه و پرداخت‌هایم را ببینم؟",
    answer:
      "با نام کاربری و رمز اولیه‌ای که دریافت می‌کنید وارد پورتال کارآموزان می‌شوید و برنامه‌ی هفتگی، اقساط، رسیدها و پیام به استاد را در همان‌جا می‌بینید.",
  },
];

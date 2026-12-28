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

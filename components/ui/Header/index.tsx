"use client";
import Link from "next/link";
import { Button } from "../Button";
import { LogIn, ShoppingBasket } from "lucide-react";
import { navItems } from "../../../core/constance";
import { usePathname } from "next/navigation";
import { img } from "framer-motion/client";

function Header() {
  const pathName = usePathname();
  return (
    <div className="fixed inset-0 top-5 shadow-card left-0 z-40 p-3 lg:w-324 flex items-center justify-between h-20 bg-background-50 border border-card-border rounded-full mx-auto">
      <div className="flex items-center gap-4">
        <Link href={"/"}>
          <img src="/icons/ofogh.svg" className="w-15 h-15" />
        </Link>
        <div className="flex flex-col gap-3">
          <h1 className="font-bold text-lg">مجتمع آموزشی افق</h1>
          <p className="text-xs text-muted">آموزش مهارت ، ساخت آینده</p>
        </div>
      </div>
      <div>
        <div className="flex items-center gap-8">
          {navItems.map((nav) => {
            const activePath = pathName === nav.link;
            return (
              <Link href={nav.link} key={nav.id} className="relative">
                {activePath && (
                  <img
                    src="/icons/lamp.svg"
                    alt=""
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 max-w-none pointer-events-none"
                  />
                )}
                <h3
                  className={
                    activePath ? "text-primary-500 font-bold text-lg" : ""
                  }
                >
                  {nav.label}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button rounded="full">
          <ShoppingBasket />
        </Button>
        <Button variant="link" color="primary" leftIcon={<LogIn />}>
          ورود / ثبت نام
        </Button>
      </div>
    </div>
  );
}

export default Header;

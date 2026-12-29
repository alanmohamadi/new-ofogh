import Link from "next/link";
import { fastLinks, footerIcons, socialMedia } from "../../../core/constance";

function Footer() {
  return (
    <footer className="w-full h-auto flex flex-col py-5 gap-3">
      <div className="w-324 h-20 mx-auto flex justify-between mt-40">
        {footerIcons.map((item) => (
          <img key={item.id} src={item.icon} className={`${item.className}`} />
        ))}
      </div>
      <div className="w-full h-5 bg-linear-to-l from-primary-500 to-secondary-500" />
      <div className="lg:w-324 h-110 bg-background border border-card-border shadow-card rounded-4xl mx-auto flex p-8 flex-col justify-between">
        <div className="flex justify-between">
          <div className="w-100 h-70 flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <Link href={"/"}>
                <img src="/icons/ofogh.svg" className="w-15 h-15" />
              </Link>
              <div className="flex flex-col gap-3">
                <h1 className="font-bold text-lg">مجتمع آموزشی افق</h1>
                <p className="text-xs text-muted">آموزش مهارت ، ساخت آینده</p>
              </div>
            </div>
            <p className="text-sm w-80">
              ثبت‌نام آنلاین دوره‌های فنی و حرفه‌ای، آموزش عملی و کارگاهی، مدرک
              معتبر و کلاس‌های کم‌جمعیت.
            </p>
            <div className="flex flex-col gap-4">
              <p className="text-xs">ما را در شبکه های اجتماعی دنبال کنید :</p>
              <div className="flex items-center gap-1">
                {socialMedia.map((item) => (
                  <div key={item.id}>
                    <Link
                      href={item.link}
                      className="w-11 h-11 rounded-full bg-white flex items-center justify-center hover:bg-background hover:scale-110 duration-300 transition-all"
                    >
                      <img src={item.icon} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {fastLinks.map((item) => (
            <div key={item.id} className="w-70 h-full flex flex-col gap-5">
              <h2 className="text-xl font-bold">{item.title}</h2>
              {item.links.map((l) =>
                l.icon ? (
                  <div key={l.id} className="flex items-start gap-2">
                    <l.icon className="shrink-0" />
                    <p>{l.link}</p>
                  </div>
                ) : (
                  <Link
                    key={l.id}
                    href={"/"}
                    className="hover:text-primary-500 hover:scale-105 duration-300 transition-all"
                  >
                    {l.link}
                  </Link>
                ),
              )}
            </div>
          ))}
        </div>
        <div className="w-full h-14 bg-primary-500 rounded-2xl flex items-center justify-between p-5 text-background text-sm">
          <p>© کلیه حقوق مادی و معنوی سایت برای آموزشگاه افق محفوظ است.</p>
          <p> 🩷 Build with love by Khatereh</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

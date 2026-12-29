import Image from "next/image";
import { Input } from "../../../../components/ui/input";
import { introShape, introText } from "../../../../core/constance";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "../../../../components/ui/Button";

function IntroSection() {
  return (
    <section className="w-324 h-130 flex items-center justify-between">
      <div className="w-200 h-105 bg-secondary-500 opacity-30 rounded-full blur-3xl absolute right-0 top-20 -z-10" />
      <div className="w-140 h-80 bg-primary-500 opacity-30 rounded-full blur-3xl absolute right-0 bottom-5 -z-10" />
      <div className="w-200 h-100 bg-card-hover opacity-100 rounded-full blur-3xl absolute left-50 bottom-0 -z-10" />
      <div className="w-110 h-full flex flex-col justify-around">
        <h1 className="lg:text-4xl font-bold">
          از امروز ، افق فردایتان را بسازید
        </h1>
        <p className="text-muted">
          دوره‌های عملی و کارگاهی با مدرسان باتجربه، مدرک معتبر
          <br /> فنی‌وحرفه‌ای و کلاس‌های کم‌جمعیت.
        </p>
        <Input
          placeholder="دنبال چه مهارتی هستی؟"
          rounded="full"
          variant="filled"
          inputSize="xl"
          rightIcon={<Search className="text-muted" />}
        />
        <div className="flex items-center gap-5">
          <Button
            rounded="full"
            size="lg"
            rightIcon={<ArrowLeft />}
            shadow="2xl"
          >
            ثبت نام آنلاین
          </Button>
          <Button rounded="full" size="lg" variant="outline" color="secondary">
            مشاهده دوره ها
          </Button>
        </div>
        <div className="flex flex-col gap-5">
          {introText.map((item) => (
            <p
              key={item.id}
              className="flex items-center gap-3 lg:text-white text-foreground font-medium"
            >
              <item.icon />
              {item.title}
            </p>
          ))}
        </div>
      </div>
      <div className="w-1/2 flex justify-center relative">
        <Image
          src={"/images/introPic.webp"}
          alt="ofogh-intitute"
          width={500}
          height={300}
        />
        {introShape.map((item) => (
          <div
            key={item.id}
            className={`absolute flex items-center justify-center ${item.className}`}
          >
            <div
              className={`absolute inset-0 rounded-full blur-md ${item.bg}`}
            />
            <p className="relative text-center font-bold text-white lg:text-lg">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default IntroSection;

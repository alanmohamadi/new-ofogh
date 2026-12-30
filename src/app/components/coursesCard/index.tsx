import Image from "next/image";
import { CoursesType } from "../../../../core/constance";
import { CalendarDays, Clock, Heart } from "lucide-react";
import { Button } from "../../../../components/ui/Button";

type CourseProps = {
  course: CoursesType;
};
function CoursesCard({ course }: CourseProps) {
  return (
    <div className="w-102 h-120 bg-card rounded-4xl flex flex-col p-3 border border-card-border group hover:bg-card-hover hover:scale-105 ease-in-out transition-all duration-300">
      <div className="w-full h-85 bg-secondary-700 group-hover:bg-primary-500 rounded-4xl flex flex-col overflow-hidden items-center justify-between pb-5 relative">
        <Image
          src={course.img}
          alt={course.title}
          width={400}
          height={400}
          className="h-70 rounded-b-4xl group-hover:scale-105 transition-all duration-300 ease-in-out"
        />
        <h3 className="font-bold text-xl group-hover:text-base">
          {course.title}
        </h3>
        <img
          src={"/icons/like.svg"}
          className="group-hover:text-primary-600 absolute top-5 right-5"
        />
      </div>
      <div className="w-full h-30 flex justify-between items-center pt-3">
        <div className="w-66 h-full flex flex-col justify-around">
          <h4 className="font-medium">{course.desc}</h4>
          <p className="text-sm text-muted">
            مدرس دوره : <span>{course.teacher}</span>
          </p>
          <div className="flex items-center gap-7">
            <div className="flex gap-2 items-center text-xs text-muted">
              <Clock size={16} />
              <p>{course.time}</p>
            </div>
            <div className="flex gap-2 items-center text-xs text-muted">
              <CalendarDays size={16} />
              <p>{course.session}</p>
            </div>
          </div>
        </div>
        <div className="w-0.5 h-full bg-card-border rounded-full" />
        <div className="w-30 h-full flex flex-col justify-around items-center">
          <p className="font-bold text-lg">
            {course.newPrice} <span className="font-normal text-xs">تومان</span>
          </p>
          <p className="line-through text-muted">{course.oldPrice}</p>
          <Button variant="link">جزییات دوره</Button>
        </div>
      </div>
    </div>
  );
}

export default CoursesCard;

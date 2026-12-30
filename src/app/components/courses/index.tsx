import { courses } from "../../../../core/constance";
import CoursesCard from "../coursesCard";

function Courses() {
  return (
    <section className="w-324 h-auto flex flex-col items-center gap-10">
      <div className="w-200 h-40 flex relative items-center justify-center">
        <div className="w-100 h-40 bg-primary-500 rounded-full blur-3xl opacity-40 absolute right-0 -z-10" />
        <div className="w-80 h-40 bg-secondary-500 rounded-full blur-3xl opacity-40 absolute right-60 -top-10 -z-10" />
        <div className="w-100 h-40 bg-card-hover rounded-full blur-3xl opacity-40 absolute left-0 -z-10" />
        <div className="flex flex-col gap-5 items-center">
          <h1 className="font-bold text-2xl">تازه ترین دوره ها</h1>
          <p className="text-sm text-muted">
            از کامپیوتر و برق تا هنر و حسابداری؛ دوره‌هایی که مستقیم به مهارت و
            درآمد می‌رسند.
          </p>
        </div>
      </div>
      <div className="w-324 h-auto flex flex-wrap justify-between gap-y-5">
        {courses.map((course) => (
          <CoursesCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

export default Courses;

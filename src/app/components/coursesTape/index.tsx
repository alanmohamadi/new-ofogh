import { tape } from "../../../../core/constance";

function CoursesTape() {
  return (
    <div className="w-full h-30 flex gap-15 items-end">
      {tape.map((item) => (
        <div key={item.id} className="flex gap-2 items-center shrink-0">
          <img src={item.icon} className="w-10 h-10" />
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export default CoursesTape;

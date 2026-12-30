import { categories } from "../../../../core/constance";

function Categories() {
  return (
    <section className="w-324 h-auto flex flex-col items-center gap-10">
      <div className="w-200 h-40 flex relative items-center justify-center">
        <div className="w-100 h-40 bg-primary-500 rounded-full blur-3xl opacity-40 absolute right-0 -z-10" />
        <div className="w-80 h-40 bg-secondary-500 rounded-full blur-3xl opacity-40 absolute right-60 -top-10 -z-10" />
        <div className="w-100 h-40 bg-card-hover rounded-full blur-3xl absolute left-0 -z-10" />
        <div className="flex flex-col gap-5 items-center">
          <h1 className="font-bold text-2xl">دسته بندی ها</h1>
          <p className="text-sm text-muted">
            دنیای یادگیری رو با انتخاب حوزه مورد علاقت شروع کن.
          </p>
        </div>
      </div>
      <div className="w-full h-40 flex items-center gap-10">
        {categories.map((item) => (
          <div
            key={item.id}
            className={`w-51 h-36 rounded-t-4xl flex flex-col items-center pt-10 justify-between hover:scale-110 hover:rotate-12 transition-all duration-300 ease-in-out cursor-pointer ${item.bgAccent}`}
          >
            <h2 className={`${item.textAccent} font-bold text-xl`}>
              {item.category}
            </h2>
            <div
              className={`w-full h-13 flex items-center justify-center rounded-t-4xl ${item.secBg}`}
            >
              <p className="text-sm">{item.courses}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;

import { whyUsCard } from "../../../../core/constance";

function WhyUs() {
  return (
    <section className="w-324 h-auto flex flex-col items-center gap-10">
      <div className="w-200 h-40 flex relative items-center justify-center">
        <div className="w-100 h-40 bg-primary-500 rounded-full blur-3xl opacity-40 absolute right-0 -z-10" />
        <div className="w-80 h-40 bg-secondary-500 rounded-full blur-3xl opacity-40 absolute right-60 -top-10 -z-10" />
        <div className="w-100 h-40 bg-card-hover rounded-full blur-3xl absolute left-0 -z-10" />
        <div className="flex flex-col gap-5 items-center">
          <h1 className="font-bold text-2xl">چرا افق انتخاب بهتریه؟</h1>
          <p className="text-sm text-muted">یاد بگیر، تمرین کن، کار پیدا کن</p>
        </div>
      </div>
      <div className="w-full h-70 flex justify-between items-center">
        {whyUsCard.map((card) => (
          <div
            key={card.id}
            className="w-77 h-60 bg-card-hover rounded-2xl overflow-hidden flex flex-col justify-between items-center pb-12 group hover:scale-105 transition-all duration-300 ease-in-out"
          >
            <div className="w-full h-25 flex justify-between items-center pl-10">
              <div className="w-25 h-25 bg-accent group-hover:bg-primary-500 rounded-bl-2xl flex items-center justify-center">
                <img
                  src={card.icon}
                  className="group-hover:rotate-12 transition-all duration-300"
                />
              </div>
              <h2 className="text-lg font-bold text-center">{card.title}</h2>
            </div>
            <p className="text-lg text-muted w-65 text-center">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyUs;

"use client";
import { faqItems } from "../../../../core/constance";
import FaqCard from "../faqCard";

function FAQ() {
  return (
    <section className="w-324 h-auto flex flex-col items-center gap-10">
      <div className="w-200 h-40 flex relative items-center justify-center">
        <div className="w-100 h-40 bg-primary-500 rounded-full blur-3xl opacity-40 absolute right-0 -z-10" />
        <div className="w-80 h-40 bg-secondary-500 rounded-full blur-3xl opacity-40 absolute right-60 -top-10 -z-10" />
        <div className="w-100 h-40 bg-card-hover rounded-full blur-3xl absolute left-0 -z-10" />
        <div className="flex flex-col gap-5 items-center">
          <h1 className="font-bold text-2xl">پاسخ پرسش های شما</h1>
          <p className="text-sm text-muted">
            پاسخ تمام سوالاتی که برای شروع یادگیری در افق دارید.
          </p>
        </div>
      </div>
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        {faqItems.map((faq) => (
          <FaqCard key={faq.id} faq={faq} />
        ))}
      </div>
    </section>
  );
}

export default FAQ;

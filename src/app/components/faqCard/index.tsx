"use client";
import { ChevronDown } from "lucide-react";
import { Button } from "../../../../components/ui/Button";
import { FaqType } from "../../../../core/constance";
import { useState } from "react";

type FaqProps = {
  faq: FaqType;
};

function FaqCard({ faq }: FaqProps) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="w-158 h-fit min-h-20 rounded-lg bg-card flex items-stretch overflow-hidden">
      <div className="w-3 self-stretch shrink-0 bg-primary-500" />
      <div className="flex-1 flex flex-col">
        <div className="min-h-20 flex justify-between items-center gap-4 px-4">
          <h2 className="font-bold py-4">{faq.question}</h2>
          <Button
            rounded="full"
            size="xs"
            onClick={() => setShowAnswer((prev) => !prev)}
          >
            <ChevronDown
              className={`transition-transform duration-300 ${
                showAnswer ? "rotate-180" : ""
              }`}
            />
          </Button>
        </div>
        <div
          className={`grid transition-all duration-300 ease-out ${
            showAnswer
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <p className="px-4 pb-5">{faq.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FaqCard;

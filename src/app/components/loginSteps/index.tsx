import { Button } from "../../../../components/ui/Button";
import { loginSteps } from "../../../../core/constance";

function LoginSteps() {
  return (
    <section className="w-324 h-auto flex flex-col items-center gap-10">
      <div className="w-200 h-40 flex relative items-center justify-center">
        <div className="w-100 h-40 bg-primary-500 rounded-full blur-3xl opacity-40 absolute right-0 -z-10" />
        <div className="w-80 h-40 bg-secondary-500 rounded-full blur-3xl opacity-40 absolute right-60 -top-10 -z-10" />
        <div className="w-100 h-40 bg-card-hover rounded-full blur-3xl absolute left-0 -z-10" />
        <div className="flex flex-col gap-5 items-center">
          <h1 className="font-bold text-2xl">مراحل ثبت نام</h1>
          <p className="text-sm text-muted">توی سه قدم آینده ات رو بساز</p>
        </div>
      </div>
      <div className="w-full h-60 flex items-center justify-between">
        {loginSteps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="w-65 h-60 flex flex-col justify-between items-center">
              <div
                className={`w-30 h-30 flex items-center rounded-tr-xl rounded-tl-4xl rounded-bl-xl rounded-br-4xl justify-center ${step.bg} text-6xl font-bold`}
              >
                {step.step}
              </div>
              <h2 className="text-xl font-bold">{step.title}</h2>
              <p className="text-sm text-muted text-center leading-7">
                {step.desc}
              </p>
            </div>
            {index !== loginSteps.length - 1 && (
              <div className="w-60 h-40 relative flex items-start justify-center">
                <div className="w-52 border border-muted border-dashed absolute top-4" />
                <div className="size-4 bg-accent-amber rounded-full blur-xs absolute left-0 top-2" />
                <div className="size-6 bg-primary-500 animate-move-dot rounded-full blur-xs absolute top-1" />
                <div className="size-4 bg-accent-cyan rounded-full blur-xs  absolute right-0 top-2" />
              </div>
            )}
          </div>
        ))}
      </div>
      <Button rounded="full" size="xl">
        شروع ثبت نام
      </Button>
    </section>
  );
}

export default LoginSteps;

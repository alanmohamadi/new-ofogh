import Categories from "./components/categories";
import Courses from "./components/courses";
import CoursesTape from "./components/coursesTape";
import FAQ from "./components/faq";
import IntroSection from "./components/introSection";
import LoginSteps from "./components/loginSteps";
import WhyUs from "./components/whyUs";

export default function Home() {
  return (
    <div className="mx-auto flex w-full flex-col items-center gap-30 pb-10 pt-40">
      <IntroSection />
      <CoursesTape />
      <Courses />
      <Categories />
      <WhyUs />
      <LoginSteps />
      <FAQ />
    </div>
  );
}

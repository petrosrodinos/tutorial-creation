import type { FC } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CourseCategoryOptions } from "@/config/constants/dropdowns/courses/course-category.options";
import { environments } from "@/config/environments";
import { useCourses } from "@/features/courses/hooks/use-courses";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { CourseCard } from "@/pages/home/components/course-card";

const HomePage: FC = () => {
  const courses = useCourses();
  usePageMetadata({ title: environments.APP_NAME });

  const sections = CourseCategoryOptions.map((category) => ({
    ...category,
    courses: courses.filter((course) => course.category === category.id),
  })).filter((section) => section.courses.length);

  return (
    <>
      <SiteHeader title={environments.APP_NAME} intro="Short animated lessons with voice, things to try, and a quick quiz." />
      <main className="page-container pb-[52px]">
        {sections.map((section) => (
          <section key={section.id} className="mt-[34px]">
            <h2 className="mb-3.5 text-[clamp(26px,3.4vw,34px)] font-bold">{section.label}</h2>
            <div className="grid gap-5">
              {section.courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
};

export default HomePage;

import { useEffect } from "react";
export function useSectionMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.1 },
    );
    document
      .querySelectorAll(
        ".section-overline, .stats-row dl > div, .process-strip li, .featured-project, .projects-heading, .additional-work, .about-composition, .about-path li",
      )
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

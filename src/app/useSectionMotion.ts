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
        ".process-strip li, .featured-project, .projects-heading, .about-composition, .about-process li, .contact-title, .email-action",
      )
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

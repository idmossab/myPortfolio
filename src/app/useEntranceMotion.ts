import { useEffect } from 'react';

export function useEntranceMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('has-entered');
        observer.unobserve(entry.target);
      }
    }, { threshold: .15 });
    const elements = document.querySelectorAll('.project-index > h2, .project-entry, .analysis-intro > h2, .analysis-workspace, .about-heading > h2, .about-letter, .contact-section > div');
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

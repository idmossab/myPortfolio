import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Navigation } from './components/Navigation';
import { ProductStage } from './components/ProductStage';
import { ProjectIndex } from './components/ProjectIndex';
import { AnalysisExample } from './components/AnalysisExample';
import { profile, projects } from '../content/portfolio';
import { useEntranceMotion } from './useEntranceMotion';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<string>(projects[0].id);
  useEntranceMotion();
  const selectProject = (id: string) => {
    setSelectedProject(id);
    if (matchMedia('(max-width: 1000px)').matches) {
      requestAnimationFrame(() => {
        const preview = document.getElementById('product-preview');
        preview?.focus({ preventScroll: true });
        preview?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      });
    }
  };
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <div className="product-story">
          <div className="reading-column">
            <section id="home" className="introduction" aria-labelledby="intro-title">
              <div className="intro-copy">
                <h1 id="intro-title">Digital Product<br />Builder</h1>
                <p className="intro-lead">I build useful tools and explore what could make them work better.</p>
                <p className="intro-description">I’m Mossab. My work connects practical problems, product thinking, AI-assisted development, and analysis.</p>
                <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={19} aria-hidden="true" /></a>
              </div>
              <div className="intro-foot"><p>Based in Oujda, Morocco.</p><p>Open to work, projects, and collaborations.</p></div>
            </section>
            <ProjectIndex selected={selectedProject} onSelect={selectProject} />
          </div>
          <aside className="product-stage" aria-label="Interactive product examples"><ProductStage projectId={selectedProject} /></aside>
        </div>
        <AnalysisExample />
        <section id="about" className="about-section" aria-labelledby="about-title">
          <div className="about-heading"><h2 id="about-title">A builder’s curiosity.<br />An analytical habit.</h2><p>Technology, communication,<br />and the space between them.</p></div>
          <div className="about-letter">
            <p>I’m Mossab Id, a digital product builder based in Oujda. I’m interested in the small points of friction that make a task harder than it needs to be.</p>
            <p>That has led me to browser tools, language-learning products, and content experiments. My background includes software-development training and email-marketing work at WEB MEDIA NETWORK.</p>
            <p>I use AI extensively to help implement and iterate. My responsibility is to understand the problem, make the product decisions, check the behavior, and keep improving the result.</p>
            <p>I’m developing my analytics and automation skills alongside that work: asking clearer questions, interpreting evidence carefully, and finding useful opportunities to reduce repetition.</p>
            <p className="signature">Mossab Id</p>
          </div>
        </section>
        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div><h2 id="contact-title">Let’s make<br />something useful.</h2><p>I’m open to employment, freelance projects, and collaborations across digital products, content, and analysis.</p></div>
          <div className="contact-links">
            <a className="button contact-button" href={`mailto:${profile.email}?subject=Let%E2%80%99s%20work%20together`}>Email Mossab <ArrowUpRight size={20} aria-hidden="true" /></a>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={18} aria-hidden="true" /></a>
            <p>Oujda, Morocco</p>
          </div>
        </section>
      </main>
      <footer className="site-footer"><a href="#home">Mossab Id</a><p>Built with AI assistance. Shaped by my decisions.</p><a href="#home">Back to top ↑</a></footer>
    </>
  );
}

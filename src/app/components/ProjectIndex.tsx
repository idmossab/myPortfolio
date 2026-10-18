import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../content/portfolio';
import { ProductScreenshots } from './ProductScreenshots';
export function ProjectIndex({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <section id="projects" className="project-index" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected work</h2><p className="section-intro">Small tools. Learning products. Decisions worth looking at.</p>
      <p className="example-note">The interactive previews and decision notes are editable examples. Product descriptions are based on supplied information and linked sources.</p>
      <div className="project-list">{projects.map(project => (
        <article className={`project-entry ${selected === project.id ? 'is-selected' : ''}`} key={project.id}>
          <button className="project-select" onClick={() => onSelect(project.id)} aria-pressed={selected === project.id} aria-controls="product-preview"><span>{project.title}</span><ArrowUpRight size={27} aria-hidden="true" /></button>
          <p className="project-category">{project.category}</p><p>{project.description}</p><p className="project-question">{project.question}</p><p className="project-status">{project.status}</p>
          {project.id === 'inspector' && <ProductScreenshots />}
          <a href="#product-preview" className="mobile-preview-link" onClick={() => onSelect(project.id)}>Open example preview ↑</a>
          <details className="project-notes"><summary>Read project notes <span aria-hidden="true">+</span></summary><div className="notes-body">
            <p>Known scope: {project.facts}</p><p>Example decision: {project.exampleDecision}</p><p>Proposed test: {project.proposedTest}</p>
            <p>My contribution: product thinking, interface decisions, AI-assisted implementation, and iteration. These notes are a draft to replace with the project’s specific decisions and test evidence.</p>
            <p>Limits: {project.limitation}</p>
          </div></details>
          {project.source && <a className="source-link" href={project.source.href} target="_blank" rel="noopener noreferrer">{project.source.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </article>
      ))}</div>
      <div className="other-work"><p>Also in the browser</p><a href="https://chromewebstore.google.com/detail/auto-radio-button/mgcpdmfbjnfhaglmghdehpdlndcihkjo" target="_blank" rel="noopener noreferrer">Auto Radio Button <ArrowUpRight size={18} aria-hidden="true" /></a><p>A small utility for selecting detectable YES/NO radio options and reducing repetitive form work.</p><figure className="auto-screenshot"><a href="/media/auto-radio.png" target="_blank" rel="noopener noreferrer"><img src="/media/auto-radio.png" alt="Auto Radio Button store screenshot showing the YES and NO selection controls" width="640" height="400" loading="lazy" decoding="async" /></a><figcaption>From the Chrome Web Store listing.</figcaption></figure></div>
    </section>
  );
}

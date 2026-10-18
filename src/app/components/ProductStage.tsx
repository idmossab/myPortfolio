import { useState } from 'react';
import { Check, ChevronRight, RotateCcw } from 'lucide-react';
import { projects, walkthrough } from '../../content/portfolio';
export function ProductStage({ projectId }: { projectId: string }) {
  const project = projects.find(item => item.id === projectId) || projects[0];
  return (
    <div id="product-preview" className="stage-inner" tabIndex={-1}>
      <div className="stage-heading"><p>A product, examined.</p><span>Interactive example</span></div>
      <div id="preview-panel" className="preview-composition" key={project.id}>{project.id === 'inspector' ? <InspectorExample /> : project.id === 'wortsuche' ? <WordExample /> : <LanguageExample />}</div>
      <p className="stage-disclaimer">Illustrative interface with sample content.<br />A way to explain a decision, not a product screenshot.</p>
      <div className="stage-bottom"><span>{project.category}</span><span>Problem → decision → test</span></div>
    </div>
  );
}
function InspectorExample() {
  const [step, setStep] = useState(0); const current = walkthrough[step]; const grouped = step > 0;
  const rows = grouped ? [
    { type: 'error', text: 'Unable to load vocabulary', source: 'vocabulary.ts:24', count: 4 },
    { type: 'warning', text: 'A translation is missing', source: 'dictionary.ts:18', count: 1 },
    { type: 'info', text: 'Local progress restored', source: 'progress.ts:09', count: 1 },
  ] : [
    { type: 'info', text: 'Local progress restored', source: 'progress.ts:09', count: 1 },
    { type: 'error', text: 'Unable to load vocabulary', source: 'vocabulary.ts:24', count: 1 },
    { type: 'error', text: 'Unable to load vocabulary', source: 'vocabulary.ts:24', count: 1 },
    { type: 'warning', text: 'A translation is missing', source: 'dictionary.ts:18', count: 1 },
    { type: 'error', text: 'Unable to load vocabulary', source: 'vocabulary.ts:24', count: 1 },
    { type: 'error', text: 'Unable to load vocabulary', source: 'vocabulary.ts:24', count: 1 },
  ];
  return (<>
    <div className="inspector-demo" data-ui>
      <div className="demo-toolbar"><span className="demo-logo" aria-hidden="true">!</span><strong>Error inspector</strong><span className="demo-local">Sample session</span></div>
      <div className="demo-summary"><span>{grouped ? '3 groups' : '6 messages'}</span><span>6 occurrences</span></div>
      <div className={`console-rows ${grouped ? 'is-grouped' : ''}`} aria-label={grouped ? 'Sample messages grouped by repeated error' : 'Sample messages in arrival order'}>{rows.map((row,index) => <div className={`console-row ${row.type}`} key={`${row.text}-${index}`}><span className="message-symbol" aria-hidden="true">{row.type === 'error' ? '×' : row.type === 'warning' ? '!' : 'i'}</span><div><p>{row.text}</p><span>{row.source}</span></div>{grouped && <span className="occurrence-count">×{row.count}</span>}</div>)}</div>
      <div className="demo-status"><span className="status-mark" aria-hidden="true" />Sample data stays in this example</div>
    </div>
    <div className="walkthrough">
      <div className="walkthrough-controls" role="group" aria-label="Walkthrough stage">{walkthrough.map((item,index) => <button key={item.id} aria-pressed={step === index} onClick={() => setStep(index)}>{item.label}</button>)}</div>
      <div className="walkthrough-copy" aria-live="polite" aria-atomic="true"><h2>{current.title}</h2><p>{current.text}</p></div>
      <button className="next-step" onClick={() => setStep((step + 1) % walkthrough.length)}>{step === walkthrough.length - 1 ? 'Back to the observation' : `See the ${step === 0 ? 'decision' : 'proposed test'}`}<ChevronRight size={18} aria-hidden="true" /></button>
    </div>
  </>);
}
function WordExample() {
  const [found,setFound] = useState(false); const letters = ['W','O','R','T','E','L','A','N','N','A','M','S','U','C','H','E'];
  return (<>
    <div className="word-demo" data-ui><div className="word-toolbar"><strong>Wortsuche</strong><span>Example exercise</span></div><p className="word-instruction" lang="de">Finde das Wort.</p>
      <div className="letter-grid" aria-hidden="true">{letters.map((letter,index) => <span className={found && index < 4 ? 'found' : ''} key={index}>{letter}</span>)}</div>
      <button className="word-action" onClick={() => setFound(!found)}>{found ? <><RotateCcw size={16} aria-hidden="true" /> Reset example</> : 'Reveal WORT'}</button>
      <div className="word-meaning" aria-live="polite">{found ? <><span lang="de">das Wort</span><span lang="ar" dir="rtl">الكلمة</span><span>the word</span></> : <p>A meaning can follow the moment of discovery.</p>}</div>
    </div><div className="walkthrough-copy"><h2>A word found.<br />A meaning connected.</h2><p>This example explores placing the meaning beside the word you just found. The next question is whether a learner remembers it.</p></div>
  </>);
}
function LanguageExample() {
  const [feedback,setFeedback] = useState(false);
  return (<>
    <div className="language-demo" data-ui><div className="word-toolbar"><strong>Writing practice</strong><span>Example exercise</span></div><p className="exercise-prompt">Write an invitation to a friend.</p><blockquote lang="de">Hallo Sara,<br />ich möchte dich am Samstag zu einem Kaffee einladen.</blockquote>
      <button className="word-action" onClick={() => setFeedback(!feedback)}>{feedback ? 'Hide example suggestion' : 'Show example suggestion'}</button>
      <div className="feedback-area" aria-live="polite">{feedback ? <><Check size={20} aria-hidden="true" /><p>The invitation is clear. Add a time and place so your friend knows how to respond.</p></> : <p>One concrete next action can be more useful than a score alone.</p>}</div>
    </div><div className="walkthrough-copy"><h2>Feedback with<br />somewhere to go.</h2><p>A suggested direction for the platform: help a learner revise one thing. This is an illustrative suggestion, not output from a live scoring service.</p></div>
  </>);
}

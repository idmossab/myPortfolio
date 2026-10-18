import { useState } from 'react';
import { analysisData } from '../../content/portfolio';
const metrics = [{ id: 'impressions', label: 'Impressions' },{ id: 'clicks', label: 'Click-through rate' },{ id: 'retention', label: 'Average viewed' }] as const;
type Metric = typeof metrics[number]['id'];
export function AnalysisExample() {
  const [metric,setMetric] = useState<Metric>('impressions');
  const values = analysisData.map(item => metric === 'impressions' ? item.impressions : metric === 'clicks' ? item.views / item.impressions * 100 : item.averageViewed);
  const max = Math.max(...values);
  return (
    <section className="analysis-section" aria-labelledby="analysis-title">
      <div className="analysis-intro"><h2 id="analysis-title">Look beyond<br />the first number.</h2><p>Product work also means looking beyond the first metric. Here’s a small content-analysis example you can explore.</p><p className="example-note">Illustrative data, not results from my channels. A simplified example period; the comparison does not establish cause.</p></div>
      <div className="analysis-workspace">
        <div className="metric-controls" role="group" aria-label="Choose an example metric">{metrics.map(item => <button key={item.id} onClick={() => setMetric(item.id)} aria-pressed={metric === item.id}>{item.label}</button>)}</div>
        <div className="analysis-bars" aria-live="polite" aria-label={`Sample ${metrics.find(item => item.id === metric)?.label}`}>{analysisData.map((item,index) => <div className="bar-row" key={item.title}><div className="bar-label"><span>{item.title}</span><strong>{metric === 'impressions' ? values[index].toLocaleString('en-US') : `${Math.round(values[index])}%`}</strong></div><div className="bar-track"><div className="bar-fill" style={{transform:`scaleX(${values[index]/max})`}} /></div></div>)}</div>
        <div className="analysis-interpretation"><h3>{metric === 'impressions' ? 'Reach is only the beginning.' : metric === 'clicks' ? 'A smaller audience can click more.' : 'Attention needs its own context.'}</h3><p>{metric === 'impressions' ? 'The story has the most impressions in this sample. That alone does not tell us whether people clicked or stayed.' : metric === 'clicks' ? 'The tutorial has a 6% sample click-through rate, versus 4% for the story. Topic, audience, and traffic source could all contribute.' : 'The music example has the highest percentage viewed. Different lengths and listening habits make direct comparisons incomplete.'}</p><p><strong>A next test:</strong> {metric === 'impressions' ? 'Compare traffic sources and click-through rate before changing the format.' : metric === 'clicks' ? 'Try a clearer title on a comparable topic, keeping the audience and reporting period in view.' : 'Inspect the retention curve and video length before deciding what to change.'}</p></div>
      </div>
    </section>
  );
}

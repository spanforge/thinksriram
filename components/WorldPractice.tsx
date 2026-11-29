'use client';

import { useRef, useState, type ReactNode } from 'react';
import { Simulator } from './WorldClient';

const transfer = 'A basket costs ₹2,000. Prices rise 5% in year one and 2% in year two. What does it cost after year two, and what would have to happen for it to get cheaper?';
const transferAnswer = 'It costs ₹2,142. The price rose 2% from ₹2,100 in year two. The basket would get cheaper if its price change were negative.';
const baseline = 'A headline says inflation fell from 6% to 3%. For the same representative basket, are prices higher, lower or unchanged compared with a year earlier? Explain.';

export function InflationPractice({ children, showTransfer = true, onReady }: { children: ReactNode; showTransfer?: boolean; onReady?: () => void }) {
  const [prediction, setPrediction] = useState('');
  const [stage, setStage] = useState(0);
  const nextHeading = useRef<HTMLHeadingElement>(null);
  function advance() {
    setStage(stage + 1);
    requestAnimationFrame(() => nextHeading.current?.focus());
  }
  return <div className="world-practice">
    {stage === 0 && <section className="world-card">
      <h2>Predict</h2><p>Imagine a headline says inflation cooled. What would you expect to pay for the same representative basket compared with a year earlier?</p>
      <fieldset><legend>Choose a prediction</legend>{['More', 'Less', 'The same', 'It depends on whether inflation is still positive'].map(option => <label key={option}><input type="radio" name="inflation-prediction" value={option} checked={prediction === option} onChange={() => setPrediction(option)} /> {option}</label>)}</fieldset>
      <div className="world-actions"><button type="button" disabled={!prediction} onClick={advance}>Read the evidence</button></div>
    </section>}
    {stage >= 1 && <section>
      <h2 ref={stage === 1 ? nextHeading : undefined} tabIndex={-1}>Read the evidence</h2>
      <p>Your prediction: <strong>{prediction}</strong>. India and the U.S. both recorded slower year-over-year inflation in April 2025. The rates were still positive, so both indexes were higher than in April 2024.</p>
      <div className="world-evidence-grid">{children}</div>
      {stage === 1 && <div className="world-actions"><button type="button" onClick={advance}>Try the simulator</button></div>}
    </section>}
    {stage >= 2 && <section>
      <h2 ref={stage === 2 ? nextHeading : undefined} tabIndex={-1}>Test the effect</h2>
      <p>Enter ₹1,000 and one year. Compare inflation rates of 6% and 3%. This tool shows what a fixed balance can buy in today’s rupees. At both rates, its purchasing power falls, with a smaller loss at 3%.</p>
      <Simulator id="SIM-001" />
      {stage === 2 && onReady && <div className="world-actions"><button type="button" onClick={onReady}>Continue to the final questions</button></div>}
      {stage === 2 && showTransfer && <div className="world-actions"><button type="button" onClick={advance}>Apply what you learned</button></div>}
    </section>}
    {stage === 3 && showTransfer && <section className="world-card">
      <h2 ref={nextHeading} tabIndex={-1}>Apply what you learned</h2>
      <label>{transfer}<textarea rows={4} maxLength={2000} /></label>
      <details><summary>Compare with a sample answer</summary><p>{transferAnswer}</p></details>
    </section>}
  </div>;
}

export function ReaderPilot({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState(0);
  const [before, setBefore] = useState('');
  const [after, setAfter] = useState('');
  const [applied, setApplied] = useState('');
  const [friction, setFriction] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  function advance() {
    setStage(stage + 1);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function download() {
    const content = { protocol: 'inflation-reader-pilot-v1', before, after, transfer: applied, friction };
    const url = URL.createObjectURL(new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.download = 'world-reader-pilot.json';
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="world-practice">
    <p>Your answers stay in this tab until you download them. Leave out names and contact details. Refreshing clears the session.</p>
    <section className="world-card">
      {stage === 0 && <><h2>Before the exercise</h2><label>{baseline}<textarea value={before} onChange={event => setBefore(event.target.value)} rows={4} maxLength={2000} /></label>
        <div className="world-actions"><button type="button" disabled={!before.trim()} onClick={advance}>Begin the exercise</button></div></>}
      {stage === 1 && <><h2 ref={heading} tabIndex={-1}>Explore the headline</h2><InflationPractice showTransfer={false} onReady={advance}>{children}</InflationPractice></>}
      {stage === 2 && <><h2 ref={heading} tabIndex={-1}>After the exercise</h2>
        <label>{baseline}<textarea value={after} onChange={event => setAfter(event.target.value)} rows={4} maxLength={2000} /></label>
        <label>{transfer}<textarea value={applied} onChange={event => setApplied(event.target.value)} rows={4} maxLength={2000} /></label>
        <label>Where, if anywhere, did you get stuck? <span>(optional)</span><textarea value={friction} onChange={event => setFriction(event.target.value)} rows={3} maxLength={2000} /></label>
        <div className="world-actions"><button type="button" disabled={!after.trim() || !applied.trim()} onClick={advance}>Finish pilot</button></div></>}
      {stage === 3 && <><h2 ref={heading} tabIndex={-1}>Pilot complete</h2><p>{transferAnswer}</p><p>Download your answers and share them with your facilitator if you choose.</p><div className="world-actions"><button type="button" onClick={download}>Download answers</button></div></>}
    </section>
  </div>;
}

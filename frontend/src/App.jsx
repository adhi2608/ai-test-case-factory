import { useState } from "react";

export default function App() {
  const [statement, setStatement] = useState("");

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand-mark">TF</div>
        <div><p className="eyebrow">AI-POWERED DEVELOPER TOOL</p><h1>Test Case Factory</h1></div>
        <span className="status">Prototype · v0.1</span>
      </header>
      <section className="intro">
        <p className="eyebrow">FROM PROBLEM TO VALIDATION</p>
        <h2>Make testing a smarter part of building.</h2>
        <p>Turn a programming problem into thoughtful test scenarios, including edge cases.</p>
      </section>
      <section className="panel">
        <label htmlFor="problem">Programming problem statement</label>
        <textarea id="problem" rows="9" value={statement}
          onChange={e => setStatement(e.target.value)}
          placeholder="Paste the problem statement, constraints, input format and output format..." />
        <div className="panel-footer">
          <span>{statement.length} characters</span>
          <button type="button" disabled={statement.trim().length < 20}>Generate test cases →</button>
        </div>
        <p className="hint">AI generation will be connected after the official task format and provider are confirmed.</p>
      </section>
      <section className="feature-grid">
        <article><span>01</span><h3>Understand</h3><p>Extract inputs, outputs and constraints from the problem.</p></article>
        <article><span>02</span><h3>Generate</h3><p>Create normal, boundary and edge-case scenarios.</p></article>
        <article><span>03</span><h3>Evaluate</h3><p>Compare submissions against reviewed cases in a secure runner.</p></article>
      </section>
      <footer>Built for the Innodata AI Hackathon · Early prototype</footer>
    </main>
  );
}

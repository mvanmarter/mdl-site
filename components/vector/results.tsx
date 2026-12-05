"use client";

import { useState } from "react";
import { cases } from "@/lib/vector-content";

export function Results() {
  const [open, setOpen] = useState(-1);

  return (
    <section id="results" className="bg-white">
      <div className="wrap sec">
        <div className="head">
          <div className="eyebrow"><span>Results</span></div>
          <h2 className="h2">Selected impact</h2>
        </div>
        <div className="cases">
          {cases.map((c, i) => {
            const isOpen = open === i;
            const id = `case-${i + 1}`;
            return (
              <div className="case" key={c.title}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="cn">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="ct">{c.title}</span>
                    <span className="cm">{c.metric}</span>
                  </span>
                  <span className="cta">{isOpen ? "Close −" : "Read the story +"}</span>
                </button>
                {isOpen && (
                  <div className="story" id={id}>
                    <div><h4>The challenge</h4><p>{c.challenge}</p></div>
                    <div><h4>The approach</h4><p>{c.approach}</p></div>
                    <div>
                      <h4>The result</h4>
                      <p>{c.result}</p>
                      {c.why && (
                        <p className="why"><strong>Why it matters now:</strong> {c.why}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

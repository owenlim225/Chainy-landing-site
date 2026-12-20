import { ConnectRecords, LabelExamples, SortAssets } from "./world-activities";
import "./worlds-section.css";

const worlds = [
  {
    name: "Web3",
    copy: "Can you tell cash, game points, and cryptocurrency apart? Use the clues to sort each one into the right bin.",
    objective: "Sort the assets",
    id: "web3",
    Activity: SortAssets,
  },
  {
    name: "Blockchain",
    copy: "Connect the records to build a chain. See what happens to the links when an earlier record changes.",
    objective: "Connect the records",
    id: "blockchain",
    Activity: ConnectRecords,
  },
  {
    name: "AI",
    copy: "Label examples to show an AI what to look for. Then check its answers and spot the mistakes.",
    objective: "Label the examples",
    id: "ai",
    Activity: LabelExamples,
  },
];

export function WorldsSection() {
  return (
    <section
      className="landing-demo"
      id="worlds"
      data-landing-stage="demo"
      tabIndex={-1}
      aria-labelledby="worlds-title"
    >
      <div className="landing-shell">
        <div className="landing-demo-heading">
          <h2 id="worlds-title">See Chainy <span>in action</span></h2>
          <p>Preview a challenge from each world.</p>
        </div>
        <div className="landing-demo-list">
          {worlds.map(({ name, id, objective, copy, Activity }) => (
            <article key={id} className="landing-demo-card" data-world={id}>
              <div className="landing-demo-illustration" role="img"
                aria-label={`${name} minigame illustration: ${objective}`}>
                <svg className="world-activity" viewBox="0 0 480 228" aria-hidden="true" focusable="false">
                  <Activity />
                </svg>
              </div>
              <div className="landing-world-copy">
                <h3>{name}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { LaneHeader } from "@/components/variant-c/nav";
import { laneResources } from "@/lib/variant-c-data";

export default function LaneResourcesPage() {
  return (
    <main className="c-shell">
      <LaneHeader active="Resources" />
      <section className="c-section">
        <h1>Dramashort reviews</h1>
        {laneResources.map((item) => (
          <article className="c-resource" key={item.title}>
            <div className="c-resource-date">{item.date}</div>
            <div>
              <span>{item.category}</span>
              <h2>{item.title}</h2>
              <p>By: {item.author}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

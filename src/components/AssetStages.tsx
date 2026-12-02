import { assetStages } from "@/content/process";

/** Step four of the process in full for a 3D film: how the model and everything around it is built. */
export function AssetStages() {
  return (
    <section className="above bg-paper-2" aria-labelledby="asset-stages-title">
      <div className="wrap grid gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:py-32">
        <div>
          <h2 id="asset-stages-title" className="display display-lg max-w-[12ch]">
            How a 3D model gets built
          </h2>
          <p className="lede mt-6">Everything that appears on screen is built before anything is animated.</p>
        </div>
        <ol className="grid gap-8">
          {assetStages.map((stage, i) => (
            <li key={stage.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-t-[3px] border-ink pt-4">
              <span className="display tabular text-[2.25rem] leading-none text-magenta" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3 className="display display-md">{stage.title}</h3>
                <p className="mt-2 max-w-[56ch]">{stage.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

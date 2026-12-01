import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="above bg-paper">
      <div className="wrap grid min-h-[100svh] content-end gap-6 pb-16 pt-32">
        <h1 className="display display-xl max-w-[12ch]">This frame is missing</h1>
        <p className="lede">The page you asked for is not here. It may have moved when the site was rebuilt.</p>
        <div>
          <Button href="/">Go to the homepage</Button>
        </div>
      </div>
    </section>
  );
}

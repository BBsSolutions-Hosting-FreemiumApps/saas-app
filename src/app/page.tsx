import { PricingTable } from "@/components/pricing/pricing-table";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">{siteConfig.name}</h1>
        <p className="mx-auto mt-3 max-w-xl text-neutral-500">
          {siteConfig.description}
        </p>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-center text-xl font-semibold">
          Quarterly billing
        </h2>
        <PricingTable />
      </section>
    </div>
  );
}

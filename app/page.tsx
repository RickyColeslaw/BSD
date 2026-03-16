import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BarChart3, FileText, LucideIcon, MapPinned, Printer } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const previewItems: { title: string; body: string; icon: LucideIcon }[] = [
    { title: "Maps", body: "Prominent map panels with subject property and nearby amenity markers.", icon: MapPinned },
    { title: "Comparisons", body: "Side-by-side comparison views built for live client meetings.", icon: BarChart3 },
    { title: "Reports", body: "Printable branded handouts that feel meeting-ready.", icon: FileText },
    { title: "Print", body: "Dedicated print routes with clean page structure.", icon: Printer }
  ];

  return (
    <main className="bg-hero-mesh">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Badge>Toronto-focused neighbourhood intelligence and comparison</Badge>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-ink lg:text-7xl">
              Enter an address. Generate a polished neighbourhood report in minutes.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              A presentation-ready demo for real estate agents to showcase client-friendly maps, school and civic context,
              commute insights, and side-by-side Toronto property comparisons.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/dashboard">
                <Button className="bg-teal hover:bg-[#0d7778]">Enter the Demo</Button>
              </Link>
              <Link href="/compare?ids=waterfront-quay,liberty-king,annex-bloor">
                <Button className="bg-white text-ink ring-1 ring-inset ring-slate-200 hover:bg-white">View Comparison Demo</Button>
              </Link>
            </div>
          </div>
          <Card className="overflow-hidden p-5">
            <div className="rounded-[28px] bg-white p-5 shadow-soft">
              <div className="rounded-[26px] bg-[#112136] p-6 text-white">
                <div className="text-sm uppercase tracking-[0.18em] text-white/65">Preview</div>
                <div className="mt-3 text-2xl font-semibold">Toronto Buyer Report</div>
                <div className="mt-2 text-white/70">88 Harbour St - Waterfront</div>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {previewItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="rounded-[24px] bg-mist p-5">
                      <Icon className="h-5 w-5 text-teal" />
                      <div className="mt-4 text-sm font-semibold text-ink">{item.title}</div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}

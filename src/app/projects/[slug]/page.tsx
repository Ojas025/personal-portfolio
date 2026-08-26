import Link from "next/link";
import { notFound } from "next/navigation";
import { ENGINEERING_PAGES } from "@/content/engineering";

interface Props {
  params: Promise<{ slug: string }>;
}

const STATUS_STYLES: Record<string, string> = {
  production: "bg-green-100 text-green-900 border-green-600",
  development: "bg-yellow-100 text-yellow-900 border-yellow-600",
  research: "bg-purple-100 text-purple-900 border-purple-600",
  archived: "bg-neutral-100 text-neutral-600 border-neutral-400",
};

export default async function EngineeringPage({ params }: Props) {
  const { slug } = await params;
  const page = ENGINEERING_PAGES.find((p) => p.slug === slug);

  if (!page) notFound();

  return (
    <div className="min-h-screen bg-[#e8e8e8] font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Link
          href="/"
          className="mb-4 inline-block border-2 border-black bg-white px-3 py-1.5 text-sm font-bold shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)]"
        >
          ← Back to portfolio
        </Link>

        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold">{page.title}</h1>
          <span
            className={`border px-2 py-0.5 text-xs font-bold uppercase ${STATUS_STYLES[page.status]}`}
          >
            {page.status}
          </span>
        </div>
      </div>
    </div>
  );
}

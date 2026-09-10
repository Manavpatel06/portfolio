import PassDetail from '../../../components/PassDetail';
import { PASSES } from '../../../lib/content';

export function generateStaticParams() {
  return PASSES.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = PASSES.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `Pass ${p.n} · ${p.title} — Manav Patel`,
    description: p.summary,
  };
}

export default function Page({ params }) {
  return <PassDetail slug={params.slug} />;
}

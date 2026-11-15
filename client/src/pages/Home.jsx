import { usePageTitle } from '../lib/hooks';

// Placeholder shell — replaced by the full landing page in M4.
export default function Home() {
  usePageTitle('');
  return (
    <section className="bg-forest-900 pb-24 pt-36 text-white">
      <div className="site-container">
        <p className="eyebrow !text-forest-100/80">Nepal&apos;s circular marketplace</p>
        <h1 className="mt-4 text-5xl tracking-tightest md:text-7xl">Give Things Another Life.</h1>
      </div>
    </section>
  );
}

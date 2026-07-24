import Link from 'next/link';
import { Icon } from 'components/site/icons';
import { SectionHeading } from 'components/site/section-heading';
import { packages, priceList } from 'data/business';

export function Pricing() {
    return (
        <section id="cennik" className="py-20 sm:py-28 bg-slate-50">
            <div className="wrap">
                <SectionHeading
                    center
                    eyebrow="Cennik"
                    title="Przejrzyste ceny bez niespodzianek"
                    lead="Wybierz gotowy pakiet serwisowy lub sprawdź orientacyjny cennik. Dokładną wycenę zawsze przedstawiamy przed rozpoczęciem prac."
                />

                <div className="grid gap-6 mt-12 lg:grid-cols-3">
                    {packages.map((pkg) => (
                        <div
                            key={pkg.name}
                            className={`relative flex flex-col p-8 border rounded-2xl ${
                                pkg.featured
                                    ? 'bg-ink text-white border-ink shadow-2xl shadow-ink/20'
                                    : 'bg-white border-slate-200'
                            }`}
                        >
                            {pkg.featured && (
                                <span className="absolute px-4 py-1 text-xs font-semibold tracking-wide text-white uppercase -translate-x-1/2 rounded-full -top-3 left-1/2 bg-accent">
                                    Najczęściej wybierany
                                </span>
                            )}
                            <h3 className={pkg.featured ? 'text-white' : 'text-ink'}>{pkg.name}</h3>
                            <p className={`mt-1 text-sm ${pkg.featured ? 'text-white/60' : 'text-slate-500'}`}>
                                {pkg.tagline}
                            </p>
                            <div className="mt-5 text-4xl font-bold font-display">
                                <span className={pkg.featured ? 'text-white' : 'text-ink'}>{pkg.price}</span>
                            </div>
                            <ul className="flex-1 mt-6 space-y-3">
                                {pkg.features.map((feature) => (
                                    <li key={feature} className="flex gap-3 text-sm">
                                        <Icon
                                            name="check"
                                            className="w-5 h-5 shrink-0 text-accent"
                                            strokeWidth={2.5}
                                        />
                                        <span className={pkg.featured ? 'text-white/80' : 'text-slate-600'}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href="#kontakt"
                                className={`mt-8 btn ${pkg.featured ? 'btn-accent' : 'btn-outline-dark'}`}
                            >
                                Wybieram ten pakiet
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="p-6 mt-8 card sm:p-8">
                    <h3 className="text-ink">Cennik szczegółowy</h3>
                    <div className="grid mt-6 gap-x-12 sm:grid-cols-2">
                        {priceList.map((item) => (
                            <div
                                key={item.name}
                                className="flex items-center justify-between gap-4 py-3 border-b border-dashed border-slate-200"
                            >
                                <span className="text-sm text-slate-600">{item.name}</span>
                                <span className="text-sm font-semibold whitespace-nowrap text-ink">{item.price}</span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 text-xs text-slate-400">
                        * Ceny orientacyjne brutto. Ostateczną wycenę podajemy po bezpłatnej diagnozie wstępnej.
                    </p>
                </div>
            </div>
        </section>
    );
}

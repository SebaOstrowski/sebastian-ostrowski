import { brands } from 'data/business';

export function Brands() {
    return (
        <section className="py-10 bg-white border-b border-slate-100">
            <div className="wrap">
                <p className="text-sm font-medium tracking-wide text-center uppercase text-slate-400">
                    Serwisujemy wszystkie marki samochodów
                </p>
                <div className="flex flex-wrap items-center justify-center mt-6 gap-x-8 gap-y-3 sm:gap-x-12">
                    {brands.map((brand) => (
                        <span key={brand} className="text-lg font-semibold tracking-tight font-display text-slate-400 sm:text-xl">
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

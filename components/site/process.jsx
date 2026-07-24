import { SectionHeading } from 'components/site/section-heading';
import { process } from 'data/business';

export function Process() {
    return (
        <section id="jak-dzialamy" className="py-20 sm:py-28">
            <div className="wrap">
                <SectionHeading
                    center
                    eyebrow="Jak działamy"
                    title="Naprawa w 4 prostych krokach"
                    lead="Prosty i przewidywalny proces — od umówienia wizyty po odbiór sprawnego auta."
                />

                <div className="grid gap-8 mt-14 sm:grid-cols-2 lg:grid-cols-4">
                    {process.map((item, index) => (
                        <div key={item.step} className="relative">
                            {index < process.length - 1 && (
                                <span
                                    className="absolute hidden h-px top-7 left-16 right-2 bg-gradient-to-r from-slate-300 to-transparent lg:block"
                                    aria-hidden="true"
                                />
                            )}
                            <span className="grid text-xl font-bold text-white w-14 h-14 place-items-center rounded-2xl bg-ink font-display">
                                {item.step}
                            </span>
                            <h3 className="mt-5 text-ink">{item.title}</h3>
                            <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

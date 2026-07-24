import Link from 'next/link';
import { Icon } from 'components/site/icons';
import { SectionHeading } from 'components/site/section-heading';
import { services } from 'data/business';

export function Services() {
    return (
        <section id="uslugi" className="py-20 sm:py-28">
            <div className="wrap">
                <SectionHeading
                    eyebrow="Nasze usługi"
                    title="Kompleksowa opieka nad Twoim autem"
                    lead="Od rutynowego przeglądu po skomplikowane naprawy — w jednym miejscu zadbamy o każdy element Twojego samochodu."
                />

                <div className="grid gap-5 mt-12 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="flex flex-col p-6 transition-all card group hover:-translate-y-1 hover:shadow-lg hover:border-accent/40"
                        >
                            <span className="grid mb-5 transition-colors w-12 h-12 rounded-xl place-items-center bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white">
                                <Icon name={service.icon} className="w-6 h-6" />
                            </span>
                            <h3 className="text-ink">{service.title}</h3>
                            <p className="flex-1 mt-2 text-sm text-slate-500">{service.desc}</p>
                            <div className="flex items-center justify-between pt-4 mt-5 border-t border-slate-100">
                                <span className="text-sm font-semibold text-ink">{service.price}</span>
                                <Link
                                    href="#kontakt"
                                    className="inline-flex items-center gap-1 text-sm font-semibold transition-colors text-slate-400 group-hover:text-accent"
                                >
                                    Umów
                                    <Icon name="arrow" className="w-4 h-4" strokeWidth={2} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="mt-8 text-sm text-center text-slate-500">
                    Nie widzisz swojej usługi?{' '}
                    <Link href="#kontakt" className="font-semibold text-accent hover:opacity-80">
                        Napisz do nas
                    </Link>{' '}
                    — pomożemy z każdą usterką.
                </p>
            </div>
        </section>
    );
}

import Link from 'next/link';
import { Icon } from 'components/site/icons';
import { SectionHeading } from 'components/site/section-heading';
import { features } from 'data/business';

export function Features() {
    return (
        <section id="dlaczego-my" className="py-20 sm:py-28 bg-slate-50">
            <div className="grid gap-12 wrap lg:grid-cols-3 lg:gap-16">
                <div className="lg:pr-4">
                    <SectionHeading
                        eyebrow="Dlaczego my"
                        title="Warsztat, któremu naprawdę zaufasz"
                        lead="Łączymy doświadczenie z nowoczesnym sprzętem i uczciwym podejściem. Wiesz, za co płacisz — i masz na to gwarancję."
                    />
                    <Link href="#kontakt" className="mt-8 btn btn-dark btn-lg">
                        Umów wizytę
                        <Icon name="arrow" className="w-5 h-5" strokeWidth={2} />
                    </Link>
                </div>

                <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-2">
                    {features.map((feature) => (
                        <div key={feature.title} className="flex gap-4">
                            <span className="grid border shrink-0 w-12 h-12 bg-white shadow-sm rounded-xl place-items-center text-accent border-slate-200/70">
                                <Icon name={feature.icon} className="w-6 h-6" />
                            </span>
                            <div>
                                <h3 className="text-base text-ink">{feature.title}</h3>
                                <p className="mt-1.5 text-sm text-slate-500">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

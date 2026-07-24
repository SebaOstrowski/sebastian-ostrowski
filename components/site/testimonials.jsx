import { Icon } from 'components/site/icons';
import { SectionHeading } from 'components/site/section-heading';
import { testimonials } from 'data/business';

function initials(name) {
    return name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
}

export function Testimonials() {
    return (
        <section id="opinie" className="py-20 sm:py-28">
            <div className="wrap">
                <SectionHeading
                    eyebrow="Opinie klientów"
                    title="Kierowcy nam ufają"
                    lead="Setki pozytywnych opinii i klienci, którzy wracają. Zobacz, co mówią o naszym warsztacie."
                />

                <div className="grid gap-6 mt-12 lg:grid-cols-3">
                    {testimonials.map((item) => (
                        <figure key={item.name} className="flex flex-col p-8 card">
                            <div className="flex gap-0.5 text-accent">
                                {Array.from({ length: item.rating }).map((_, i) => (
                                    <Icon key={i} name="star" className="w-5 h-5" />
                                ))}
                            </div>
                            <blockquote className="flex-1 mt-4 text-slate-600">„{item.text}”</blockquote>
                            <figcaption className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                                <span className="grid text-sm font-semibold text-white rounded-full w-11 h-11 place-items-center bg-ink">
                                    {initials(item.name)}
                                </span>
                                <span>
                                    <span className="block font-semibold text-ink">{item.name}</span>
                                    <span className="block text-sm text-slate-400">{item.car}</span>
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

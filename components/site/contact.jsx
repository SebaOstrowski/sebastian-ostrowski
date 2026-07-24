import { Icon } from 'components/site/icons';
import { BookingForm } from 'components/site/booking-form';
import { business } from 'data/business';

const contactItems = [
    { icon: 'phone', label: 'Telefon', value: business.phone, href: business.phoneHref },
    { icon: 'mail', label: 'E-mail', value: business.email, href: business.emailHref },
    { icon: 'pin', label: 'Adres', value: `${business.street}, ${business.city}`, href: business.mapsHref }
];

export function Contact() {
    return (
        <section id="kontakt" className="relative py-20 overflow-hidden bg-ink text-white sm:py-28">
            <div className="bg-grid absolute inset-0 opacity-50" aria-hidden="true" />
            <div
                className="absolute rounded-full -bottom-32 -right-24 h-96 w-96 bg-accent/15 blur-[110px]"
                aria-hidden="true"
            />

            <div className="relative grid gap-12 wrap lg:grid-cols-2 lg:gap-16">
                <div>
                    <span className="eyebrow">
                        <span className="w-6 h-px bg-accent" aria-hidden="true" />
                        Kontakt
                    </span>
                    <h2 className="mt-4 text-white">Umów wizytę już dziś</h2>
                    <p className="max-w-md mt-4 text-lg text-white/70">
                        Zostaw zgłoszenie, a oddzwonimy i potwierdzimy termin. Możesz też po prostu do nas zadzwonić —
                        chętnie doradzimy.
                    </p>

                    <div className="grid gap-4 mt-10">
                        {contactItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="flex items-center gap-4 group"
                                {...(item.icon === 'pin' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                                <span className="grid border shrink-0 w-12 h-12 rounded-xl place-items-center bg-white/5 border-white/10 text-accent">
                                    <Icon name={item.icon} className="w-6 h-6" strokeWidth={2} />
                                </span>
                                <span>
                                    <span className="block text-sm text-white/50">{item.label}</span>
                                    <span className="block text-lg font-semibold text-white group-hover:text-accent">
                                        {item.value}
                                    </span>
                                </span>
                            </a>
                        ))}
                    </div>

                    <div className="p-6 mt-8 border rounded-2xl bg-white/5 border-white/10">
                        <div className="flex items-center gap-2 font-semibold text-white">
                            <Icon name="clock" className="w-5 h-5 text-accent" strokeWidth={2} />
                            Godziny otwarcia
                        </div>
                        <dl className="mt-4 space-y-2">
                            {business.hours.map((row) => (
                                <div key={row.day} className="flex items-center justify-between text-sm">
                                    <dt className="text-white/60">{row.day}</dt>
                                    <dd className="font-medium text-white">{row.time}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <div className="p-6 bg-white shadow-2xl rounded-3xl sm:p-8 text-ink">
                    <h3 className="text-ink">Formularz rezerwacji</h3>
                    <p className="mt-1 mb-6 text-sm text-slate-500">
                        Wypełnij formularz — odezwiemy się, aby potwierdzić termin wizyty.
                    </p>
                    <BookingForm />
                </div>
            </div>
        </section>
    );
}

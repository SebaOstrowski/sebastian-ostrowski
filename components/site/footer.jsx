import Link from 'next/link';
import { Logo } from 'components/site/logo';
import { Icon } from 'components/site/icons';
import { business, nav, services } from 'data/business';

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-[#070a0f] text-white/70">
            <div className="grid gap-10 py-16 wrap sm:grid-cols-2 lg:grid-cols-4">
                <div className="sm:col-span-2 lg:col-span-1">
                    <Logo light />
                    <p className="mt-5 text-sm text-white/60 max-w-xs">
                        Nowoczesny warsztat samochodowy. Naprawy, diagnostyka i przeglądy z gwarancją — dla każdej marki
                        auta.
                    </p>
                    <div className="flex gap-3 mt-6">
                        {['facebook', 'instagram'].map((social) => (
                            <a
                                key={social}
                                href="#top"
                                aria-label={social}
                                className="grid border w-10 h-10 rounded-xl place-items-center bg-white/5 border-white/10 text-white/70 hover:text-accent hover:border-accent/40"
                            >
                                <Icon name={social} className="w-5 h-5" strokeWidth={2} />
                            </a>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-semibold tracking-wide text-white uppercase">Usługi</h4>
                    <ul className="mt-4 space-y-2.5 text-sm">
                        {services.slice(0, 6).map((service) => (
                            <li key={service.title}>
                                <Link href="#uslugi" className="text-white/60 hover:text-accent">
                                    {service.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold tracking-wide text-white uppercase">Nawigacja</h4>
                    <ul className="mt-4 space-y-2.5 text-sm">
                        {nav.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className="text-white/60 hover:text-accent">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold tracking-wide text-white uppercase">Kontakt</h4>
                    <ul className="mt-4 space-y-3 text-sm">
                        <li className="flex items-start gap-2.5">
                            <Icon name="pin" className="w-4 h-4 mt-0.5 shrink-0 text-accent" strokeWidth={2} />
                            <span className="text-white/60">
                                {business.street}
                                <br />
                                {business.city}
                            </span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <Icon name="phone" className="w-4 h-4 shrink-0 text-accent" strokeWidth={2} />
                            <a href={business.phoneHref} className="text-white/60 hover:text-accent">
                                {business.phone}
                            </a>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <Icon name="mail" className="w-4 h-4 shrink-0 text-accent" strokeWidth={2} />
                            <a href={business.emailHref} className="text-white/60 hover:text-accent">
                                {business.email}
                            </a>
                        </li>
                        <li className="flex items-start gap-2.5">
                            <Icon name="clock" className="w-4 h-4 mt-0.5 shrink-0 text-accent" strokeWidth={2} />
                            <span className="text-white/60">{business.hoursShort}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="flex flex-col gap-2 py-6 text-sm wrap sm:flex-row sm:items-center sm:justify-between text-white/40">
                    <p>
                        © {year} {business.name}. Wszelkie prawa zastrzeżone.
                    </p>
                    <p>Zaprojektowane z myślą o kierowcach.</p>
                </div>
            </div>
        </footer>
    );
}

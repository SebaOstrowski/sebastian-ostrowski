'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Logo } from 'components/site/logo';
import { Icon } from 'components/site/icons';
import { business, nav } from 'data/business';

export function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md border-slate-200/70">
            <div className="flex items-center justify-between h-16 wrap sm:h-20">
                <Link href="#top" aria-label={business.name} onClick={() => setOpen(false)}>
                    <Logo />
                </Link>

                <nav className="items-center hidden gap-8 lg:flex">
                    {nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-slate-600 hover:text-accent"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="items-center hidden gap-3 lg:flex">
                    <a href={business.phoneHref} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                        <Icon name="phone" className="w-4 h-4 text-accent" strokeWidth={2} />
                        {business.phone}
                    </a>
                    <Link href="#kontakt" className="btn btn-accent">
                        Umów wizytę
                    </Link>
                </div>

                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
                    aria-expanded={open}
                    className="grid w-11 h-11 place-items-center rounded-xl text-ink hover:bg-slate-100 lg:hidden"
                >
                    <Icon name={open ? 'close' : 'menu'} className="w-6 h-6" strokeWidth={2} />
                </button>
            </div>

            {open && (
                <div className="border-t lg:hidden border-slate-200 bg-white">
                    <nav className="flex flex-col px-5 py-4 wrap">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="py-3 text-base font-medium border-b text-slate-700 border-slate-100 hover:text-accent"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="flex flex-col gap-3 pt-5">
                            <a href={business.phoneHref} className="btn btn-outline-dark btn-lg">
                                <Icon name="phone" className="w-5 h-5 text-accent" strokeWidth={2} />
                                {business.phone}
                            </a>
                            <Link href="#kontakt" onClick={() => setOpen(false)} className="btn btn-accent btn-lg">
                                Umów wizytę
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}

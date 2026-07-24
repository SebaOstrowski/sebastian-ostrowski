import Link from 'next/link';
import { Icon } from 'components/site/icons';
import { business } from 'data/business';

const heroPoints = ['Gwarancja 24 mies.', 'Bezpłatna diagnoza wstępna', 'Auto zastępcze'];

export function Hero() {
    return (
        <section id="top" className="relative overflow-hidden bg-ink text-white">
            {/* Tło */}
            <div className="absolute inset-0 bg-grid" aria-hidden="true" />
            <div
                className="absolute -top-40 -right-32 h-[36rem] w-[36rem] rounded-full bg-accent/25 blur-[120px]"
                aria-hidden="true"
            />
            <div
                className="absolute -bottom-48 -left-32 h-[32rem] w-[32rem] rounded-full bg-sky-500/10 blur-[120px]"
                aria-hidden="true"
            />

            <div className="relative py-16 wrap sm:py-20 lg:py-28">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
                    <div>
                        <span className="inline-flex items-center gap-2 px-3 py-1.5 text-sm border rounded-full bg-white/5 border-white/10">
                            <span className="flex text-accent">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Icon key={i} name="star" className="w-4 h-4" />
                                ))}
                            </span>
                            <span className="font-semibold text-white">{business.rating}/5</span>
                            <span className="text-white/50">· {business.reviewsCount} opinii</span>
                        </span>

                        <h1 className="mt-6 text-white">
                            Twoje auto w rękach <span className="text-accent">ekspertów</span>.
                        </h1>

                        <p className="max-w-xl mt-6 text-lg text-white/70">
                            Nowoczesny warsztat samochodowy w Warszawie. Diagnostyka, naprawy i przeglądy z gwarancją —
                            szybko, uczciwie i w przejrzystej cenie.
                        </p>

                        <div className="flex flex-col gap-3 mt-8 sm:flex-row">
                            <Link href="#kontakt" className="btn btn-accent btn-lg">
                                Umów wizytę
                                <Icon name="arrow" className="w-5 h-5" strokeWidth={2} />
                            </Link>
                            <a href={business.phoneHref} className="btn btn-outline btn-lg">
                                <Icon name="phone" className="w-5 h-5" strokeWidth={2} />
                                {business.phone}
                            </a>
                        </div>

                        <ul className="flex flex-wrap gap-x-6 gap-y-3 mt-10">
                            {heroPoints.map((point) => (
                                <li key={point} className="inline-flex items-center gap-2 text-sm text-white/70">
                                    <span className="grid rounded-full w-5 h-5 place-items-center bg-accent/15 text-accent">
                                        <Icon name="check" className="w-3.5 h-3.5" strokeWidth={2.5} />
                                    </span>
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl" aria-hidden="true" />
                        <div className="relative p-5 sm:p-7 border rounded-[2rem] bg-white/[0.04] border-white/10 backdrop-blur-sm">
                            <CarIllustration />
                        </div>

                        <div className="absolute flex items-center gap-3 px-4 py-3 bg-white shadow-xl -top-4 -right-2 sm:-right-5 rounded-2xl text-ink shadow-black/30">
                            <span className="grid w-9 h-9 rounded-xl place-items-center bg-accent/10 text-accent">
                                <Icon name="star" className="w-5 h-5" />
                            </span>
                            <span className="leading-tight">
                                <span className="block text-lg font-bold font-display text-ink">{business.rating}/5</span>
                                <span className="block text-xs text-slate-500">ocena klientów</span>
                            </span>
                        </div>

                        <div className="absolute flex items-center gap-3 px-4 py-3 bg-white shadow-xl -bottom-4 -left-2 sm:-left-5 rounded-2xl text-ink shadow-black/30">
                            <span className="grid w-9 h-9 rounded-xl place-items-center bg-accent/10 text-accent">
                                <Icon name="shield" className="w-5 h-5" strokeWidth={2} />
                            </span>
                            <span className="leading-tight">
                                <span className="block text-lg font-bold font-display text-ink">24 mies.</span>
                                <span className="block text-xs text-slate-500">gwarancji na usługi</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function CarIllustration() {
    return (
        <svg viewBox="0 0 560 300" className="w-full h-auto" role="img" aria-label="Nowoczesny samochód w serwisie">
            <defs>
                <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f3f6fb" />
                    <stop offset="1" stopColor="#c2cddc" />
                </linearGradient>
                <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#31435d" />
                    <stop offset="1" stopColor="#1c2637" />
                </linearGradient>
                <radialGradient id="rim" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#e2e8f0" />
                    <stop offset="1" stopColor="#94a3b8" />
                </radialGradient>
            </defs>

            {/* cień na podłodze */}
            <ellipse cx="285" cy="266" rx="215" ry="16" fill="#000000" opacity="0.35" />

            {/* linie prędkości */}
            <g stroke="#ff5a1f" strokeWidth="4" strokeLinecap="round" opacity="0.8">
                <path d="M18 150h46" />
                <path d="M8 172h34" />
                <path d="M26 194h30" />
            </g>

            {/* nadwozie */}
            <path
                d="M84 240C71 240 66 234 66 224L68 204C69 195 75 191 85 189L160 180L200 132C208 120 222 114 238 114L338 114C365 114 381 127 395 148L418 180L494 192C509 195 517 202 517 216L517 232C517 237 513 240 507 240Z"
                fill="url(#body)"
                stroke="#e2e8f0"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />

            {/* szyby */}
            <path
                d="M214 132C219 123 229 119 240 119L330 119C348 119 360 129 370 143L214 143Z"
                fill="url(#glass)"
            />
            <path d="M292 119v24" stroke="#0b0f17" strokeWidth="4" strokeLinecap="round" opacity="0.55" />

            {/* akcent boczny */}
            <path
                d="M96 214L500 214"
                stroke="#ff5a1f"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.9"
            />

            {/* światła */}
            <path d="M70 200h16a4 4 0 0 1 4 4v6h-20Z" fill="#ff8636" />
            <rect x="497" y="200" width="18" height="12" rx="3" fill="#ff5a1f" />

            {/* koła */}
            {[160, 400].map((cx) => (
                <g key={cx}>
                    <circle cx={cx} cy="240" r="42" fill="#0e131c" />
                    <circle cx={cx} cy="240" r="42" fill="none" stroke="#1c2635" strokeWidth="2" />
                    <circle cx={cx} cy="240" r="18" fill="url(#rim)" />
                    <circle cx={cx} cy="240" r="4.5" fill="#475569" />
                    <g stroke="#94a3b8" strokeWidth="3" strokeLinecap="round">
                        <path d={`M${cx} 226v-8`} />
                        <path d={`M${cx} 262v-8`} />
                        <path d={`M${cx - 18} 240h-8`} />
                        <path d={`M${cx + 18} 240h8`} />
                    </g>
                </g>
            ))}
        </svg>
    );
}

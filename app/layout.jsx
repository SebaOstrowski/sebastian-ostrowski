import '../styles/globals.css';
import { business } from '../data/business';

const description =
    'Nowoczesny warsztat samochodowy w Warszawie. Diagnostyka komputerowa, naprawy, przeglądy i serwis klimatyzacji z gwarancją. Umów wizytę online.';

export const metadata = {
    metadataBase: new URL('https://autoprecyzja.pl'),
    title: {
        template: `%s | ${business.name}`,
        default: `${business.name} — Mechanika samochodowa w Warszawie`
    },
    description,
    keywords: [
        'mechanik',
        'warsztat samochodowy',
        'autoserwis',
        'diagnostyka komputerowa',
        'wymiana oleju',
        'geometria kół',
        'serwis klimatyzacji',
        'Warszawa'
    ],
    openGraph: {
        title: `${business.name} — Mechanika samochodowa`,
        description,
        type: 'website',
        locale: 'pl_PL'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="pl" className="scroll-smooth">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased bg-white text-slate-600">{children}</body>
        </html>
    );
}

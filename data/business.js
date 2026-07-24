// Wszystkie treści i dane kontaktowe w jednym miejscu — łatwo je podmienić.
// Dane teleadresowe są przykładowe (placeholdery) — zastąp je danymi warsztatu.

export const business = {
    name: 'AutoSerwis Precyzja',
    brandLead: 'AutoSerwis',
    brandAccent: 'Precyzja',
    tagline: 'Mechanika samochodowa',
    phone: '+48 500 600 700',
    phoneHref: 'tel:+48500600700',
    email: 'kontakt@autoprecyzja.pl',
    emailHref: 'mailto:kontakt@autoprecyzja.pl',
    street: 'ul. Warsztatowa 12',
    city: '00-000 Warszawa',
    mapsHref: 'https://maps.google.com/?q=ul.+Warsztatowa+12+Warszawa',
    rating: '4,9',
    reviewsCount: '1200+',
    hours: [
        { day: 'Poniedziałek – Piątek', time: '8:00 – 18:00' },
        { day: 'Sobota', time: '9:00 – 14:00' },
        { day: 'Niedziela', time: 'Nieczynne' }
    ],
    hoursShort: 'Pon–Pt 8:00–18:00 · Sob 9:00–14:00'
};

export const nav = [
    { label: 'Usługi', href: '#uslugi' },
    { label: 'Dlaczego my', href: '#dlaczego-my' },
    { label: 'Jak działamy', href: '#jak-dzialamy' },
    { label: 'Cennik', href: '#cennik' },
    { label: 'Opinie', href: '#opinie' },
    { label: 'Kontakt', href: '#kontakt' }
];

export const services = [
    {
        icon: 'gauge',
        title: 'Diagnostyka komputerowa',
        desc: 'Pełne odczytanie kodów błędów i precyzyjna diagnoza usterek wszystkich systemów auta.',
        price: 'od 99 zł'
    },
    {
        icon: 'oil',
        title: 'Wymiana oleju i filtrów',
        desc: 'Sprawna wymiana oleju, filtrów oraz kontrola płynów eksploatacyjnych.',
        price: 'od 149 zł'
    },
    {
        icon: 'brake',
        title: 'Układ hamulcowy',
        desc: 'Wymiana klocków, tarcz i płynu hamulcowego. Bezpieczeństwo przede wszystkim.',
        price: 'od 199 zł'
    },
    {
        icon: 'suspension',
        title: 'Zawieszenie i geometria',
        desc: 'Naprawa zawieszenia i komputerowe ustawienie geometrii kół w technologii 3D.',
        price: 'od 179 zł'
    },
    {
        icon: 'snowflake',
        title: 'Serwis klimatyzacji',
        desc: 'Nabijanie, odgrzybianie ozonem i kontrola szczelności układu klimatyzacji.',
        price: 'od 149 zł'
    },
    {
        icon: 'tire',
        title: 'Opony i wyważanie',
        desc: 'Sezonowa wymiana opon, wyważanie kół oraz przechowalnia kompletów.',
        price: 'od 89 zł'
    },
    {
        icon: 'engine',
        title: 'Silnik i rozrząd',
        desc: 'Wymiana rozrządu, naprawy mechaniczne i kompleksowe remonty jednostek napędowych.',
        price: 'wycena'
    },
    {
        icon: 'bolt',
        title: 'Elektryka i elektronika',
        desc: 'Diagnoza i naprawa instalacji elektrycznej, akumulatory oraz układy rozruchu.',
        price: 'od 120 zł'
    }
];

export const features = [
    { icon: 'shield', title: 'Gwarancja 24 miesiące', desc: 'Na wszystkie wykonane usługi i zamontowane części.' },
    { icon: 'wrench', title: 'Doświadczeni mechanicy', desc: 'Zespół z ponad 15-letnim stażem i regularnymi szkoleniami.' },
    { icon: 'gear', title: 'Sprawdzone części', desc: 'Montujemy oryginały OE oraz zamienniki klasy premium.' },
    { icon: 'calendar', title: 'Krótkie terminy', desc: 'Wizytę umówisz online lub telefonicznie — często jeszcze tego samego dnia.' },
    { icon: 'check', title: 'Przejrzyste ceny', desc: 'Wycena zawsze przed naprawą. Płacisz dokładnie tyle, ile ustalimy.' },
    { icon: 'car', title: 'Auto zastępcze', desc: 'Na czas dłuższej naprawy zapewniamy samochód zastępczy.' }
];

export const process = [
    { step: '01', title: 'Umów wizytę', desc: 'Zadzwoń lub wypełnij formularz online — dobierzemy dogodny termin.' },
    { step: '02', title: 'Bezpłatna diagnoza', desc: 'Sprawdzamy auto i przygotowujemy przejrzystą wycenę naprawy.' },
    { step: '03', title: 'Naprawa', desc: 'Realizujemy usługę na sprawdzonych częściach z gwarancją jakości.' },
    { step: '04', title: 'Odbiór auta', desc: 'Odbierasz sprawny samochód wraz z dokumentacją wykonanych prac.' }
];

export const stats = [
    { value: '15+', label: 'lat doświadczenia' },
    { value: '30 000+', label: 'naprawionych aut' },
    { value: '4,9/5', label: 'średnia ocen klientów' },
    { value: '24 mies.', label: 'gwarancji na usługi' }
];

export const packages = [
    {
        name: 'Przegląd Podstawowy',
        price: '199 zł',
        tagline: 'Idealny przed sezonem',
        featured: false,
        features: [
            'Kontrola 30 punktów bezpieczeństwa',
            'Sprawdzenie poziomu płynów',
            'Test akumulatora i alternatora',
            'Kontrola układu hamulcowego',
            'Raport stanu technicznego auta'
        ]
    },
    {
        name: 'Pakiet Komfort',
        price: '399 zł',
        tagline: 'Najczęściej wybierany',
        featured: true,
        features: [
            'Wszystko z pakietu Podstawowego',
            'Wymiana oleju i filtra oleju',
            'Diagnostyka komputerowa',
            'Kontrola zawieszenia i geometrii',
            'Odgrzybianie klimatyzacji'
        ]
    },
    {
        name: 'Pakiet Premium',
        price: '699 zł',
        tagline: 'Pełna kontrola auta',
        featured: false,
        features: [
            'Wszystko z pakietu Komfort',
            'Wymiana kompletu filtrów',
            'Ustawienie geometrii kół 3D',
            'Serwis klimatyzacji z nabiciem',
            'Auto zastępcze na czas serwisu'
        ]
    }
];

export const priceList = [
    { name: 'Wymiana oleju z filtrem', price: 'od 149 zł' },
    { name: 'Diagnostyka komputerowa', price: 'od 99 zł' },
    { name: 'Wymiana klocków hamulcowych (oś)', price: 'od 199 zł' },
    { name: 'Wymiana tarcz i klocków (oś)', price: 'od 349 zł' },
    { name: 'Geometria kół 3D', price: 'od 179 zł' },
    { name: 'Serwis klimatyzacji z nabiciem', price: 'od 149 zł' },
    { name: 'Wymiana opon (komplet)', price: 'od 89 zł' },
    { name: 'Wymiana rozrządu', price: 'od 899 zł' }
];

export const testimonials = [
    {
        name: 'Marcin K.',
        car: 'Audi A4 B8',
        rating: 5,
        text: 'Konkretna diagnoza i uczciwa cena. Znaleźli usterkę, z którą dwa inne warsztaty sobie nie poradziły. Serdecznie polecam!'
    },
    {
        name: 'Anna W.',
        car: 'Toyota Yaris',
        rating: 5,
        text: 'Miła obsługa i wszystko wytłumaczone od A do Z. Auto gotowe w umówionym terminie, bez ukrytych kosztów. Wracam na pewno.'
    },
    {
        name: 'Piotr Z.',
        car: 'BMW 320d',
        rating: 5,
        text: 'Profesjonalne podejście i nowoczesny sprzęt. Wycena przed naprawą, więc żadnych niespodzianek na koniec. Pełen profesjonalizm.'
    }
];

export const brands = [
    'Volkswagen',
    'Audi',
    'BMW',
    'Mercedes',
    'Toyota',
    'Ford',
    'Opel',
    'Škoda',
    'Renault',
    'Hyundai'
];

// Lista usług do wyboru w formularzu rezerwacji
export const serviceOptions = [
    'Diagnostyka komputerowa',
    'Wymiana oleju i filtrów',
    'Układ hamulcowy',
    'Zawieszenie i geometria',
    'Serwis klimatyzacji',
    'Opony i wyważanie',
    'Silnik i rozrząd',
    'Elektryka i elektronika',
    'Przegląd / pakiet serwisowy',
    'Inne / nie wiem'
];

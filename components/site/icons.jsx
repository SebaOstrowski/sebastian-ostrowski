// Zestaw spójnych ikon SVG (24×24, stroke = currentColor) używanych w całym serwisie.

const ICONS = {
    gauge: (
        <>
            <path d="M3.5 19a8.5 8.5 0 1 1 17 0" />
            <path d="M12 19l4.2-5.2" />
            <circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none" />
        </>
    ),
    oil: <path d="M12 3s6 6.4 6 10.4A6 6 0 0 1 6 13.4C6 9.4 12 3 12 3z" />,
    brake: (
        <>
            <circle cx="13" cy="12" r="7.5" />
            <circle cx="13" cy="12" r="2.6" />
            <path d="M4.8 8.5A2 2 0 0 0 3 10.5v3a2 2 0 0 0 1.8 2" />
        </>
    ),
    suspension: (
        <>
            <path d="M8 4h8M8 20h8" />
            <path d="M8 4c0 2 8 2 8 4s-8 2-8 4 8 2 8 4-8 2-8 4" />
        </>
    ),
    snowflake: (
        <>
            <path d="M12 3v18" />
            <path d="M4.2 7.5l15.6 9" />
            <path d="M19.8 7.5l-15.6 9" />
            <path d="M12 6.5l2.3-2M12 6.5l-2.3-2M12 17.5l2.3 2M12 17.5l-2.3 2" />
        </>
    ),
    tire: (
        <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3.4" />
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        </>
    ),
    engine: (
        <>
            <path d="M4 9h3V6h4l2 2h5v3h2v5h-2v2H9l-2-2H4z" />
            <path d="M9 6h3" />
        </>
    ),
    bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="currentColor" stroke="none" />,
    wrench: (
        <path d="M15 5.5a4 4 0 0 0-5.3 5.3L3.5 17l3.5 3.5 6.2-6.2A4 4 0 0 0 18.5 9l-2.6 2.6-2.9-.6-.6-2.9z" />
    ),
    gear: (
        <>
            <circle cx="12" cy="12" r="3.2" />
            <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1" />
        </>
    ),
    shield: (
        <>
            <path d="M12 3l7 3v5c0 4.6-3 7.7-7 9-4-1.3-7-4.4-7-9V6z" />
            <path d="M9 12l2 2 4-4.2" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="5" width="18" height="16" rx="2.5" />
            <path d="M3 9.5h18M8 3v4M16 3v4" />
        </>
    ),
    check: <path d="M4 12.5l5 5L20 6.5" />,
    car: (
        <>
            <path d="M4 12l1.8-4.2A3 3 0 0 1 8.6 6h6.8a3 3 0 0 1 2.8 1.8L20 12" />
            <path d="M2.5 12h19a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1h-1.4" />
            <path d="M4.9 17.5H3.5a1 1 0 0 1-1-1V13" />
            <circle cx="7.6" cy="17.5" r="2" />
            <circle cx="16.4" cy="17.5" r="2" />
            <path d="M9.6 17.5h4.8" />
        </>
    ),
    phone: (
        <path d="M5 4h3l1.8 4.5-2.3 1.4a11 11 0 0 0 5 5l1.4-2.3L18.5 16v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
    ),
    pin: (
        <>
            <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.6" />
        </>
    ),
    clock: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5.2l3.4 2" />
        </>
    ),
    mail: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="M4 7.5l8 5.5 8-5.5" />
        </>
    ),
    star: (
        <path
            d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.1l1-5.8-4.2-4.1 5.8-.9z"
            fill="currentColor"
            stroke="none"
        />
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    facebook: (
        <path
            d="M14 9h3V6h-3a4 4 0 0 0-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2a1 1 0 0 1 1-1z"
            fill="currentColor"
            stroke="none"
        />
    ),
    instagram: (
        <>
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
        </>
    )
};

export function Icon({ name, className = 'w-6 h-6', strokeWidth = 1.75 }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {ICONS[name] ?? null}
        </svg>
    );
}

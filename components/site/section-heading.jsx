export function SectionHeading({ eyebrow, title, lead, center = false, dark = false }) {
    return (
        <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
            {eyebrow && (
                <span className="eyebrow">
                    <span className="w-6 h-px bg-accent" aria-hidden="true" />
                    {eyebrow}
                </span>
            )}
            <h2 className={`mt-4 ${dark ? 'text-white' : ''}`}>{title}</h2>
            {lead && <p className={`mt-4 text-lg ${dark ? 'text-white/70' : 'text-slate-500'}`}>{lead}</p>}
        </div>
    );
}

import { Icon } from 'components/site/icons';
import { business } from 'data/business';

export function Logo({ light = false }) {
    return (
        <span className="inline-flex items-center gap-2.5">
            <span className="grid w-10 h-10 text-white shadow-lg place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-soft shadow-accent/30">
                <Icon name="wrench" className="w-5 h-5" strokeWidth={2} />
            </span>
            <span className="leading-tight">
                <span className={`block text-lg font-bold font-display tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
                    {business.brandLead} <span className="text-accent">{business.brandAccent}</span>
                </span>
                <span
                    className={`block text-[11px] font-medium uppercase tracking-[0.2em] ${
                        light ? 'text-white/50' : 'text-slate-400'
                    }`}
                >
                    {business.tagline}
                </span>
            </span>
        </span>
    );
}

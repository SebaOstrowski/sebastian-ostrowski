import { stats } from 'data/business';

export function Stats() {
    return (
        <section className="relative py-16 overflow-hidden bg-ink text-white sm:py-20">
            <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <div
                className="absolute rounded-full -top-24 left-1/2 -translate-x-1/2 h-72 w-[36rem] bg-accent/15 blur-[110px]"
                aria-hidden="true"
            />
            <div className="relative grid grid-cols-2 gap-8 text-center wrap lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label}>
                        <div className="text-4xl font-bold font-display text-accent sm:text-5xl">{stat.value}</div>
                        <div className="mt-2 text-sm text-white/60">{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

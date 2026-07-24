import { Header } from 'components/site/header';
import { Hero } from 'components/site/hero';
import { Brands } from 'components/site/brands';
import { Services } from 'components/site/services';
import { Features } from 'components/site/features';
import { Process } from 'components/site/process';
import { Stats } from 'components/site/stats';
import { Pricing } from 'components/site/pricing';
import { Testimonials } from 'components/site/testimonials';
import { Contact } from 'components/site/contact';
import { Footer } from 'components/site/footer';
import { Icon } from 'components/site/icons';
import { business } from 'data/business';

export default function Page() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Brands />
                <Services />
                <Features />
                <Process />
                <Stats />
                <Pricing />
                <Testimonials />
                <Contact />
            </main>
            <Footer />

            {/* Przycisk „zadzwoń" widoczny na telefonach */}
            <a
                href={business.phoneHref}
                aria-label={`Zadzwoń ${business.phone}`}
                className="fixed z-40 grid text-white rounded-full shadow-xl bottom-5 right-5 w-14 h-14 place-items-center bg-accent shadow-accent/40 lg:hidden"
            >
                <Icon name="phone" className="w-6 h-6" strokeWidth={2} />
            </a>
        </>
    );
}

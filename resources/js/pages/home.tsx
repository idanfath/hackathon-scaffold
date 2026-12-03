import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { About } from '@/features/landing/components/about';
import { Faq } from '@/features/landing/components/faq';
import { Footer } from '@/features/landing/components/footer';
import { Header } from '@/features/landing/components/header';
import { Hero } from '@/features/landing/components/hero';

const description = 'description';
const title = 'title';

function LandingPage() {
    return (
        <>
            <Head title={title}>
                <meta
                    head-key="description"
                    name="description"
                    content={description}
                />
                <meta name="theme-color" content="#FAF9F6" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary" />
            </Head>
            <Header />
            <Hero />
            <About />
            <Faq />
            <Footer />
        </>
    );
}

LandingPage.layout = (page: ReactNode) => page;

export default LandingPage;

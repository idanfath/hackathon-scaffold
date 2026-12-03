import { Container } from '@/components/layout/container';
import { cn } from '@/lib/utils';

function Faq({ className }: { className?: string }) {
    return (
        <Container
            id="faq"
            className={cn(
                'flex min-h-screen items-center justify-between py-4 sm:py-6',
                className,
            )}
        >
            {/* TODO: faq section */}
            faq
        </Container>
    );
}

export { Faq };

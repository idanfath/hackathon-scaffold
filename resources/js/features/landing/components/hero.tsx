import { Container } from '@/components/layout/container';
import { cn } from '@/lib/utils';

function Hero({ className }: { className?: string }) {
    return (
        <Container
            id="hero"
            className={cn(
                'flex min-h-screen items-center justify-between py-4 sm:py-6',
                className,
            )}
        >
            {/* TODO: hero section */}
            hero
        </Container>
    );
}

export { Hero };

import { Container } from '@/components/layout/container';
import { cn } from '@/lib/utils';

function About({ className }: { className?: string }) {
    return (
        <Container
            id="about"
            className={cn(
                'flex min-h-screen items-center justify-between py-4 sm:py-6',
                className,
            )}
        >
            {/* TODO: about section */}
            about
        </Container>
    );
}

export { About };

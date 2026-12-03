import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, LogOut, RotateCw } from 'lucide-react';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { useConfirm } from '@/hooks/use-confirm';
import StatusLayout from '@/layout/StatusLayout';
import asset from '@/lib/assets';
import { home, logout } from '@/routes';
import app from '@/routes/app';
import type { Auth } from '@/types/auth';

type ErrorStatus = 403 | 404 | 419 | 500 | 503;

type ErrorPageProps = {
    status: number;
    /** Only set when the server wrote it for users (see AppServiceProvider). */
    message?: string | null;
};

const copy: Record<ErrorStatus, { title: string; description: string }> = {
    403: {
        title: 'Akses ditolak',
        description: 'Anda tidak memiliki izin untuk membuka halaman ini.',
    },
    404: {
        title: 'Halaman tidak ditemukan',
        description:
            'Tautannya mungkin salah ketik, atau halamannya sudah dihapus.',
    },
    419: {
        title: 'Sesi kedaluwarsa',
        description:
            'Halaman ini terbuka terlalu lama. Muat ulang, lalu coba lagi.',
    },
    500: {
        title: 'Terjadi kesalahan server',
        description: 'Silakan coba lagi beberapa saat lagi.',
    },
    503: {
        title: 'Sedang dalam pemeliharaan',
        description: 'Layanan akan kembali sebentar lagi.',
    },
};

function toErrorStatus(status: number): ErrorStatus {
    return status in copy ? (status as ErrorStatus) : 500;
}

const ErrorPage: InertiaPageWithLayout<ErrorPageProps> = ({
    status,
    message,
}) => {
    const [confirm, confirmDialog] = useConfirm();
    const { auth } = usePage<{ auth?: Auth }>().props;
    const user = auth?.user;
    const isBanned = Boolean(user?.is_banned);
    const known = toErrorStatus(status);
    const { title, description } = copy[known];
    const canRetry = known === 419 || known === 500 || known === 503;

    const confirmLogout = () =>
        confirm({
            title: 'Konfirmasi keluar',
            description: 'Apakah Anda yakin ingin keluar dari akun Anda?',
            confirmLabel: 'Keluar',
            cancelLabel: 'Batal',
            destructive: true,
            onConfirm: () => router.post(logout.url()),
        });

    return (
        <>
            <Head title={title} />

            <div className="flex flex-1 flex-col gap-6 sm:flex-none">
                <div className="flex flex-col items-center gap-4 text-center">
                    <img
                        src={asset(
                            'assets/illustrations/error_illustration.png',
                        )}
                        alt=""
                        className="w-full max-w-xs rounded-md object-cover"
                    />
                    <div className="flex flex-col gap-2">
                        <p className="text-6xl font-bold">{status}</p>
                        <h1 className="text-2xl font-semibold">{title}</h1>
                        <p className="text-muted-foreground">
                            {message || description}
                        </p>
                    </div>
                </div>

                <div className="mt-auto flex flex-col gap-2 sm:mt-0 sm:flex-row sm:justify-center">
                    {isBanned ? (
                        <Button
                            size="lg"
                            mobileLarge
                            variant="destructive"
                            onClick={confirmLogout}
                        >
                            <LogOut aria-hidden="true" />
                            Keluar
                        </Button>
                    ) : (
                        <>
                            {canRetry ? (
                                <Button
                                    size="lg"
                                    mobileLarge
                                    onClick={() => window.location.reload()}
                                >
                                    <RotateCw aria-hidden="true" />
                                    Muat ulang
                                </Button>
                            ) : (
                                <Button asChild size="lg" mobileLarge>
                                    <Link
                                        href={
                                            user
                                                ? app.dashboard.url()
                                                : home.url()
                                        }
                                    >
                                        {user ? 'Ke dashboard' : 'Ke beranda'}
                                    </Link>
                                </Button>
                            )}
                            <Button
                                size="lg"
                                mobileLarge
                                variant="outline"
                                onClick={() => window.history.back()}
                            >
                                <ArrowLeft aria-hidden="true" />
                                Kembali
                            </Button>
                            {known === 403 && user && (
                                <Button
                                    size="lg"
                                    mobileLarge
                                    variant="ghost"
                                    onClick={confirmLogout}
                                >
                                    Ganti akun
                                </Button>
                            )}
                        </>
                    )}
                </div>
            </div>

            {confirmDialog}
        </>
    );
};

ErrorPage.layout = (page: ReactNode) => <StatusLayout>{page}</StatusLayout>;

export default ErrorPage;

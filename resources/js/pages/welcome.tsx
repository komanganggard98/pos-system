import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login } from '@/routes';
import { register } from '@/routes';
import { LayoutDashboard, Receipt } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';

export default function Welcome() {
    const { auth, name } = usePage().props;
    return (
        <>
            <Head title={name} />
            <div className="flex min-h-screen flex-col items-center p-6 lg:justify-center lg:p-8">
                <header className="mb-6 w-full max-w-[335px] text-sm not-has-[nav]:hidden lg:max-w-4xl">
                    <nav className="flex items-center justify-between gap-4 ">
                        <AppLogoIcon className="size-5 fill-current text-white dark:text-black" />
                        
                        <div>
                            {auth.user ? (
                                <Link href={dashboard()}>
                                    <Button
                                        type="button"
                                        size={`sm`}
                                        variant={`outline`}
                                    >
                                        Dashboard
                                    </Button>
                                </Link>
                            ) : (
                                <>
                                    <Link href={login()}>
                                        
                                        <Button
                                            type="button"
                                            size={`sm`}
                                            variant={`outline`}
                                        >
                                            Log in
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>
                <div className="flex w-full items-center justify-center opacity-100 transition-opacity duration-750 lg:grow starting:opacity-0">
                    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
                        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                            {/* Left Column: Headline & CTA */}
                            <div className="space-y-6 lg:col-span-7">

                                <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                                    Fast Checkout &amp; Clear Sales Tracking
                                </h1>

                                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                                    Process transaction smoothly, monitor order statuses,
                                    and inspect complete transaction history in one unified POS
                                    workspace.
                                </p>

                            </div>

                            {/* Right Column: Operational Overview Card */}
                            <div className="lg:col-span-5">
                                <div className="rounded-2xl border dark:border-neutral-600 p-6">
                                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-neutral-600 pb-4">
                                        <div>
                                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                                Operational Modes
                                            </p>
                                            <h2 className="mt-0.5 text-base font-semibold">
                                                Cashier &amp; Admin Flow
                                            </h2>
                                        </div>
                                        <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                            Ready
                                        </span>
                                    </div>

                                    <div className="mt-4 space-y-3 text-sm">
                                        <div className="flex items-start gap-3 rounded-xl p-3.5 dark:bg-neutral-900">
                                            <div className="mt-0.5 rounded-lg bg-blue-100 dark:bg-blue-950/30 p-2 text-blue-700">
                                                <Receipt className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="font-semibold">
                                                    POS Terminal (/pos)
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Add cart items, apply discounts or customer info, and
                                                    complete checkout.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 rounded-xl p-3.5 dark:bg-neutral-900">
                                            <div className="mt-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/30 p-2 text-amber-700">
                                                <LayoutDashboard className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="font-semibold">
                                                    Admin Dashboard (/dashboard)
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Filter orders by cashier, status, and date range with
                                                    detail modals.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3 Core Highlights */}
                        <section
                            id="pos-workflow"
                            className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3"
                        >
                            <div className="rounded-xl border dark:border-neutral-600 p-5">
                                <p className="text-xs font-semibold uppercase text-blue-600">
                                    01. Fast Counter
                                </p>
                                <h3 className="mt-1.5 text-base font-semibold">
                                    Guided Checkout
                                </h3>
                                <p className="mt-1.5 text-sm text-muted-foreground">
                                    Validate active items and totals consistently before recording each
                                    order.
                                </p>
                            </div>

                            <div className="rounded-xl border dark:border-neutral-600 p-5">
                                <p className="text-xs font-semibold uppercase text-blue-600">
                                    02. Order History &amp; Details
                                </p>
                                <h3 className="mt-1.5 text-base font-semibold">
                                    Easy Audit Trail
                                </h3>
                                <p className="mt-1.5 text-sm text-muted-foreground">
                                    Inspect invoices, customer info, cashiers, discounts, and payment
                                    logs in a detail modal.
                                </p>
                            </div>

                            <div className="rounded-xl border dark:border-neutral-600 p-5">
                                <p className="text-xs font-semibold uppercase text-blue-600">
                                    03. Role Routing
                                </p>
                                <h3 className="mt-1.5 text-base font-semibold">
                                    Automatic Role Redirects
                                </h3>
                                <p className="mt-1.5 text-sm text-muted-foreground">
                                    Admins head straight to the dashboard while cashiers go directly
                                    to the POS screen.
                                </p>
                            </div>
                        </section>
                    </main>
                </div>
                <div className="hidden h-14.5 lg:block"></div>
            </div>
        </>
    );
}

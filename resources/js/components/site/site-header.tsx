import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, ClipboardList, LogOut, Menu, MessageCircle, Pencil, ShoppingCart, UserRound } from 'lucide-react';
import { useState } from 'react';

import Logo from '@/components/site/logo';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

const NAV = [
    { label: 'Layanan', href: '/layanan' },
    { label: 'Paket', href: '/paket' },
    { label: 'Preview Desain', href: '/desain' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Tim', href: '/tim' },
    { label: 'Kontak', href: '/kontak' },
];

const SECONDARY_NAV = [
    { label: 'Tentang Kami', href: '/tentang-kami' },
    { label: 'Tim', href: '/tim' },
    { label: 'Kalkulator Biaya', href: '/kalkulator' },
    { label: 'Kebijakan Privasi', href: '/kebijakan-privasi' },
];

export default function SiteHeader() {
    const { site, whatsapp, auth, cart } = usePage<SharedProps>().props;
    const { url } = usePage();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) => (href === '/' ? url === '/' : url.startsWith(href));

    return (
        <header className="sticky top-0 z-40 border-b border-border/70 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
            <div className="container-page flex h-[69px] items-center justify-between gap-4">
                <Logo name={site.brand.name ?? 'DevCraft Studio'} />

                <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 md:flex">
                    {NAV.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive(item.href) ? 'page' : undefined}
                            className={cn(
                                'rounded-lg px-3 py-2.5 text-[15px] font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700 xl:px-3.5',
                                isActive(item.href) && 'bg-brand-50 text-brand-700',
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    <Link href="/keranjang" aria-label="Keranjang" className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-navy transition-colors hover:bg-brand-50 hover:text-brand-700">
                        <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                        {cart.count > 0 ? <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[0.65rem] font-bold text-white">{cart.count}</span> : null}
                    </Link>
                    {whatsapp.configured && whatsapp.url ? (
                        <a
                            href={whatsapp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700 xl:inline-flex"
                        >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            WhatsApp
                        </a>
                    ) : null}
                    {auth.user ? (
                        <>
                            {auth.user.role === 'customer' ? (
                                <>
                                    <Link href="/pesanan-saya" aria-label="Pesanan Saya" title="Pesanan Saya" className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy transition-colors hover:bg-brand-50 hover:text-brand-700"><ClipboardList className="h-5 w-5" aria-hidden="true" /></Link>
                                </>
                            ) : null}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button
                                        type="button"
                                        aria-label="Menu akun"
                                        title="Menu akun"
                                        className="inline-flex h-10 max-w-40 items-center gap-1.5 border-0 bg-transparent px-2 text-navy transition-colors hover:bg-brand-50 hover:text-brand-700"
                                    >
                                        <UserRound className="h-5 w-5" aria-hidden="true" />
                                        <span className="truncate text-sm font-medium">{auth.user.name}</span>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-44">
                                    <DropdownMenuItem asChild>
                                        <Link href="/profil" className="w-full cursor-pointer">
                                            <Pencil className="h-4 w-4" aria-hidden="true" />
                                            Edit profile
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/logout" method="post" as="button" className="w-full cursor-pointer">
                                            <LogOut className="h-4 w-4" aria-hidden="true" />
                                            Keluar
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </>
                    ) : (
                        <>
                            <Link href="/daftar" className="rounded-lg px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700">Daftar</Link>
                            <Button asChild size="sm" className="h-9 rounded-lg px-4"><Link href="/login">Masuk</Link></Button>
                        </>
                    )}
                </div>

                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <button
                            type="button"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-navy transition-colors hover:bg-ice md:hidden"
                            aria-label="Buka menu navigasi"
                        >
                            <Menu className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </DialogTrigger>
                    <DialogContent className="left-auto top-0 h-full max-h-none w-[86vw] max-w-xs translate-x-0 translate-y-0 gap-0 rounded-none border-l border-border p-0">
                        <DialogTitle className="sr-only">Menu navigasi</DialogTitle>
                        <div className="flex h-16 items-center border-b border-border px-5">
                            <Logo name={site.brand.name ?? 'DevCraft Studio'} />
                        </div>
                        <nav aria-label="Navigasi mobile" className="flex flex-col gap-0.5 p-4">
                            {!auth.user ? <Link href="/keranjang" onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700">Keranjang</Link> : null}
                            {NAV.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    aria-current={isActive(item.href) ? 'page' : undefined}
                                    className={cn(
                                        'rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700',
                                        isActive(item.href) && 'bg-brand-50 text-brand-700',
                                    )}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-auto space-y-2 border-t border-border p-4">
                            {auth.user ? (
                                auth.user.role === 'customer' ? (
                                    <>
                                        <Button asChild className="w-full"><Link href="/keranjang" onClick={() => setOpen(false)}>Keranjang</Link></Button>
                                        <Button asChild variant="outline" className="w-full"><Link href="/pesanan-saya" onClick={() => setOpen(false)}>Pesanan Saya</Link></Button>
                                        <Button asChild variant="outline" className="w-full"><Link href="/profil" onClick={() => setOpen(false)}>Profil saya</Link></Button>
                                    </>
                                ) : null
                            ) : (
                                <Button asChild className="w-full"><Link href="/login" onClick={() => setOpen(false)}>Masuk</Link></Button>
                            )}
                            {auth.user && auth.user.role !== 'customer' ? <Button asChild variant="outline" className="w-full"><Link href="/profil" onClick={() => setOpen(false)}>Profil saya</Link></Button> : null}
                            {auth.user ? <Link href="/logout" method="post" as="button" onClick={() => setOpen(false)} className="inline-flex w-full items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-navy">Keluar</Link> : <Link href="/daftar" onClick={() => setOpen(false)} className="inline-flex w-full items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-navy">Daftar</Link>}
                            <Button asChild variant="outline" className="w-full">
                                <Link href="/kontak" onClick={() => setOpen(false)}>
                                    Konsultasi proyek
                                </Link>
                            </Button>
                            {whatsapp.configured && whatsapp.url ? (
                                <a
                                    href={whatsapp.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-navy"
                                >
                                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                                    Chat WhatsApp
                                </a>
                            ) : null}
                            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2 text-xs text-muted-foreground">
                                {SECONDARY_NAV.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className="transition-colors hover:text-brand-700"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </header>
    );
}

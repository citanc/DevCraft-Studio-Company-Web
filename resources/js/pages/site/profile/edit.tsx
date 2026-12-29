import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { useState } from 'react';
import { ImagePlus, Save, ShieldCheck, UserRound } from 'lucide-react';

import Breadcrumbs from '@/components/site/breadcrumbs';
import SiteLayout from '@/components/site/site-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ProfileData {
    name: string;
    email: string;
    role_label: string;
    avatar: string | null;
}

interface ProfileForm {
    _method: string;
    name: string;
    email: string;
    current_password: string;
    password: string;
    password_confirmation: string;
    avatar: File | null;
}

export default function ProfileEdit({ profile }: { profile: ProfileData }) {
    const form = useForm<ProfileForm>({
        _method: 'patch',
        name: profile.name,
        email: profile.email,
        current_password: '',
        password: '',
        password_confirmation: '',
        avatar: null,
    });
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.post('/profil', {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                form.reset('current_password', 'password', 'password_confirmation', 'avatar');
                setAvatarPreview(null);
            },
        });
    };

    return (
        <SiteLayout>
            <Head title="Profil Saya" />
            <section className="border-b border-border bg-white">
                <div className="container-page py-8">
                    <Breadcrumbs items={[{ label: 'Beranda', href: '/' }, { label: 'Profil Saya' }]} />
                    <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy">Profil Saya</h1>
                    <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Perbarui informasi akun dan kata sandi Anda.</p>
                </div>
            </section>

            <section className="bg-ice/40 py-10">
                <div className="container-page grid gap-5 lg:grid-cols-[1.5fr_1fr]">
                    <div className="rounded-xl border border-border bg-white p-5 sm:p-6">
                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <p className="text-sm font-semibold text-navy">Foto profil</p>
                                <div className="mt-3 flex flex-wrap items-center gap-4">
                                    <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-border bg-ice text-muted-foreground">
                                        {avatarPreview || profile.avatar ? <img src={avatarPreview ?? profile.avatar ?? ''} alt="Foto profil" className="h-full w-full object-cover" /> : <UserRound className="h-8 w-8" aria-hidden="true" />}
                                    </div>
                                    <div>
                                        <label htmlFor="profile-avatar" className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-ice">
                                            <ImagePlus className="h-4 w-4" aria-hidden="true" />
                                            Pilih foto
                                        </label>
                                        <input
                                            id="profile-avatar"
                                            type="file"
                                            accept=".jpg,.jpeg,.png,.webp"
                                            className="sr-only"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0] ?? null;
                                                form.setData('avatar', file);
                                                setAvatarPreview(file ? URL.createObjectURL(file) : null);
                                            }}
                                        />
                                        <p className="mt-1.5 text-xs text-muted-foreground">JPG, PNG, atau WebP. Maksimal 4 MB.</p>
                                        {form.errors.avatar ? <p className="mt-1 text-xs text-red-600">{form.errors.avatar}</p> : null}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="profile-name">Nama</Label>
                                <Input id="profile-name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} required className="mt-1.5" />
                                {form.errors.name ? <p className="mt-1 text-xs text-red-600">{form.errors.name}</p> : null}
                            </div>
                            <div>
                                <Label htmlFor="profile-email">Email</Label>
                                <Input id="profile-email" type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} required className="mt-1.5" />
                                {form.errors.email ? <p className="mt-1 text-xs text-red-600">{form.errors.email}</p> : null}
                            </div>
                            <div className="border-t border-border pt-5">
                                <p className="text-sm font-semibold text-navy">Ganti kata sandi</p>
                                <p className="mt-1 text-xs text-muted-foreground">Kosongkan jika tidak ingin mengganti kata sandi.</p>
                            </div>
                            <div>
                                <Label htmlFor="current-password">Kata sandi saat ini</Label>
                                <Input id="current-password" type="password" autoComplete="current-password" value={form.data.current_password} onChange={(event) => form.setData('current_password', event.target.value)} className="mt-1.5" />
                                {form.errors.current_password ? <p className="mt-1 text-xs text-red-600">{form.errors.current_password}</p> : null}
                            </div>
                            <div>
                                <Label htmlFor="new-password">Kata sandi baru</Label>
                                <Input id="new-password" type="password" autoComplete="new-password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} className="mt-1.5" />
                                <p className="mt-1 text-xs text-muted-foreground">Minimal 12 karakter dengan kombinasi huruf dan angka.</p>
                                {form.errors.password ? <p className="mt-1 text-xs text-red-600">{form.errors.password}</p> : null}
                            </div>
                            <div>
                                <Label htmlFor="password-confirmation">Ulangi kata sandi baru</Label>
                                <Input id="password-confirmation" type="password" autoComplete="new-password" value={form.data.password_confirmation} onChange={(event) => form.setData('password_confirmation', event.target.value)} className="mt-1.5" />
                                {form.errors.password_confirmation ? <p className="mt-1 text-xs text-red-600">{form.errors.password_confirmation}</p> : null}
                            </div>
                            <Button type="submit" disabled={form.processing} className="rounded-lg">
                                <Save className="h-4 w-4" aria-hidden="true" />
                                {form.processing ? 'Menyimpan…' : 'Simpan perubahan'}
                            </Button>
                        </form>
                    </div>
                    <div className="space-y-5">
                        <div className="rounded-xl border border-border bg-white p-5">
                            <p className="text-sm font-semibold text-navy">Peran akun</p>
                            <div className="mt-3 flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50/60 p-3">
                                <ShieldCheck className="h-4 w-4 text-brand-700" aria-hidden="true" />
                                <span className="text-sm font-medium text-navy">{profile.role_label}</span>
                            </div>
                            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Peran akun dikelola oleh administrator dan tidak dapat diubah dari halaman ini.</p>
                        </div>
                        <div className="rounded-xl border border-border bg-white p-5">
                            <p className="text-sm font-semibold text-navy">Keamanan</p>
                            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Jika mengganti kata sandi, masukkan kata sandi saat ini sebagai konfirmasi keamanan.</p>
                        </div>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}

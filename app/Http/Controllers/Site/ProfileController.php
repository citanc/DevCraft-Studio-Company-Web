<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\ProfileUpdateRequest;
use App\Services\ActivityLogger;
use App\Services\ImageUploader;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(): Response
    {
        $user = request()->user();

        return Inertia::render('site/profile/edit', [
            'profile' => [
                'name' => $user->name,
                'email' => $user->email,
                'role_label' => $user->role->label(),
                'avatar' => $this->avatarUrl($user->avatar),
            ],
        ]);
    }

    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $user = $request->user();
        $validated = $request->validated();
        $previousName = $user->name;
        $previousEmail = $user->email;
        $previousAvatar = $user->avatar;
        $changes = [];

        $user->fill([
            'name' => $validated['name'],
            'email' => $validated['email'],
        ]);

        if ($previousName !== $validated['name']) {
            $changes['name'] = ['from' => $previousName, 'to' => $validated['name']];
        }

        if ($previousEmail !== $validated['email']) {
            $changes['email'] = ['from' => $previousEmail, 'to' => $validated['email']];
        }

        if (filled($validated['password'] ?? null)) {
            $user->password = $validated['password'];
            $changes['password'] = 'Kata sandi diperbarui';
        }

        if ($request->hasFile('avatar')) {
            if (filled($user->avatar) && ! Str::startsWith($user->avatar, ['http://', 'https://'])) {
                Storage::disk('public')->delete($user->avatar);
            }

            $user->avatar = ImageUploader::store($request->file('avatar'), 'avatars')['path'];
            $changes['avatar'] = [
                'from' => filled($previousAvatar) ? 'Foto profil sebelumnya' : 'Belum ada foto',
                'to' => 'Foto profil baru',
            ];
        }

        $user->save();

        ActivityLogger::log('profile.updated', $user, ['changes' => $changes]);

        return back()->with('success', 'Profil berhasil diperbarui.');
    }

    private function avatarUrl(?string $avatar): ?string
    {
        if (blank($avatar)) {
            return null;
        }

        return Str::startsWith($avatar, ['http://', 'https://'])
            ? $avatar
            : Storage::disk('public')->url($avatar);
    }
}

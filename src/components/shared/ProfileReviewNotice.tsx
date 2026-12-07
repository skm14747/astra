'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useProfile } from '@/lib/profile/context';
import { useT } from '@/lib/i18n';

const ProfileModal = dynamic(() => import('./ProfileModal'), { ssr: false });

export default function ProfileReviewNotice() {
  const { profiles, updateProfile } = useProfile();
  const t = useT();
  const [editingId, setEditingId] = useState<string | null>(null);

  const flagged = profiles.find(p => p.needsReview);
  const editing = editingId ? profiles.find(p => p.id === editingId) ?? null : null;

  if (!flagged && !editing) return null;

  return (
    <>
      {flagged && (
        <div role="status" className="relative z-20 mx-auto mt-3 max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.07] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-amber-100/90 sm:text-sm">
              {t('profile.reviewNotice', { name: flagged.name })}
            </p>
            <div className="flex flex-shrink-0 gap-2">
              <button
                type="button"
                onClick={() => setEditingId(flagged.id)}
                className="min-h-10 rounded-lg bg-amber-500/90 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400"
              >
                {t('profile.reviewCheck')}
              </button>
              <button
                type="button"
                onClick={() => updateProfile(flagged.id, { needsReview: false })}
                className="min-h-10 rounded-lg border border-amber-500/30 px-3 py-1.5 text-xs text-amber-100/80 transition-colors hover:border-amber-400"
              >
                {t('profile.reviewDismiss')}
              </button>
            </div>
          </div>
        </div>
      )}
      {editing && (
        <ProfileModal key={editing.id} open editProfile={editing} onClose={() => setEditingId(null)} />
      )}
    </>
  );
}

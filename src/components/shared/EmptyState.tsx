'use client';
import { useState } from 'react';
import { useT } from '@/lib/i18n';
import ProfileModal from './ProfileModal';

interface Props {
  icon?: string;
  title: string;
  description: string;
  /** Use h2 when the layout already ships an SSR document h1. */
  titleAs?: 'h1' | 'h2';
}

export default function EmptyState({ icon = '✦', title, description, titleAs = 'h1' }: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const t = useT();
  const TitleTag = titleAs;
  return (
    <>
      <div className="flex flex-col items-center justify-center py-28 text-center max-w-md mx-auto">
        <div className="relative mb-8">
          <div className="absolute inset-0 w-24 h-24 rounded-full bg-gradient-to-br from-violet-600/20 to-pink-600/10 blur-xl -m-2" />
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-violet-600/15 to-transparent flex items-center justify-center border border-violet-500/10">
            <span className="text-4xl drop-shadow-[0_0_12px_rgba(124,92,252,0.4)]">{icon}</span>
          </div>
        </div>
        <TitleTag className="font-display text-2xl font-bold mb-3 text-white">{title}</TitleTag>
        <p className="text-sm text-zinc-400 leading-relaxed mb-8">{description}</p>
        <button onClick={() => setModalOpen(true)} className="cosmic-btn">
          {t('profile.createCta')}
        </button>
      </div>
      <ProfileModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

'use client';

import { Leaf, Mountain, Cat } from 'lucide-react';

export type Category = 'nature' | 'mountain' | 'animal';

interface Props {
    active: Category;
    onSelect: (cat: Category) => void;
}

const tabs: { icon: React.ReactNode; cat: Category; label: string }[] = [
    { icon: <Leaf size={15} />, cat: 'nature', label: 'Nature photos' },
    { icon: <Mountain size={15} />, cat: 'mountain', label: 'Mountain photos' },
    { icon: <Cat size={15} />, cat: 'animal', label: 'Animal photos' },
];

export default function GalleryNavBar({ active, onSelect }: Props) {
    const activeIndex = tabs.findIndex((t) => t.cat === active);

    return (
        <div className="relative flex items-center h-[50px] px-1 rounded-full bg-black/50 backdrop-blur-xl ring-1 ring-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] pointer-events-auto w-fit">

            {/* Sliding active pill */}
            <div
                className="absolute top-1 left-1 h-[calc(100%-8px)] rounded-full bg-white/25 ring-1 ring-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_2px_8px_rgba(0,0,0,0.2)] transition-transform duration-[300ms] ease-[cubic-bezier(1,0,0.4,1)]"
                style={{
                    width: 'calc((100% - 8px) / 3)',
                    transform: `translateX(${activeIndex * 100}%)`,
                }}
            />

            {tabs.map((tab) => (
                <button
                    key={tab.cat}
                    type="button"
                    aria-label={tab.label}
                    aria-pressed={active === tab.cat}
                    onClick={() => onSelect(tab.cat)}
                    className={[
                        'relative z-10 flex items-center justify-center',
                        'w-[70px] h-full rounded-full cursor-pointer',
                        'transition-colors duration-200',
                        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2',
                        active === tab.cat
                            ? 'text-white'
                            : 'text-white/90 hover:text-white',
                    ].join(' ')}
                >
                    {tab.icon}
                </button>
            ))}
        </div>
    );
}

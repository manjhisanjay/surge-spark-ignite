import React from 'react';
import * as Icons from 'lucide-react';

const typeStyles = {
  ai: {
    bg: 'bg-indigo-500/10',
    text: 'text-indigo-300',
    border: 'border-indigo-500/30',
    icon: 'Sparkles',
  },
  competitor: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-300',
    border: 'border-rose-500/30',
    icon: 'Target',
  },
  trend: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    border: 'border-emerald-500/30',
    icon: 'TrendingUp',
  },
  longtail: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-300',
    border: 'border-amber-500/30',
    icon: 'Hash',
  },
  default: {
    bg: 'bg-slate-500/10',
    text: 'text-slate-300',
    border: 'border-slate-500/30',
    icon: 'Tag',
  },
};

export default function KeywordChip({ keyword, type = 'default' }) {
  const style = typeStyles[type] || typeStyles.default;
  const LucideIcon = Icons?.[style.icon] || Icons.HelpCircle;

  return (
    <div
      className={[
        'inline-flex items-center gap-2',
        'px-3 py-1.5',
        'rounded-2xl',
        'border',
        'backdrop-blur-md',
        'transition-all duration-300',
        'hover:scale-105 hover:shadow-[0_0_20px_rgba(94,106,210,0.4)]',
        style.bg,
        style.text,
        style.border,
      ].join(' ')}
    >
      <LucideIcon className="w-3.5 h-3.5" />
      <span className="text-sm font-medium tracking-wide">{keyword}</span>
    </div>
  );
}
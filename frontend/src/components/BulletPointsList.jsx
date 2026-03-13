import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function BulletPointsList({ bulletPoints = [] }) {
  if (!bulletPoints.length) return null;

  return (
    <div className="font-['Inter']">
      <ul className="space-y-3">
        {bulletPoints.map((text, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-white/90 hover:text-white transition-colors duration-300"
          >
            <Icon
              name="Sparkles"
              className="w-5 h-5 text-[#5E6AD2] flex-shrink-0 mt-0.5"
            />
            <span className="leading-relaxed">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
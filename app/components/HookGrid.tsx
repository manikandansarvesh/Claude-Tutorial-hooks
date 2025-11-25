'use client';

import { Hook } from '@/types/hooks';
import HookCard from './HookCard';

interface HookGridProps {
  hooks: Hook[];
  onHookClick: (hook: Hook) => void;
}

export default function HookGrid({ hooks, onHookClick }: HookGridProps) {
  if (hooks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <svg
          className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          No hooks found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-md">
          Try adjusting your search or filters to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {hooks.map((hook) => (
        <div key={hook.id} onClick={() => onHookClick(hook)} className="cursor-pointer">
          <HookCard hook={hook} />
        </div>
      ))}
    </div>
  );
}

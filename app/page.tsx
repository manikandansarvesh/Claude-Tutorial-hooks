'use client';

import { useState, useMemo } from 'react';
import { Hook } from '@/types/hooks';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import HookGrid from './components/HookGrid';
import HookModal from './components/HookModal';
import hooksData from '@/data/hooks.json';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedHook, setSelectedHook] = useState<Hook | null>(null);

  const hooks = hooksData as Hook[];

  // Filter hooks based on search and category
  const filteredHooks = useMemo(() => {
    return hooks.filter((hook) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'All' || hook.category === selectedCategory;

      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        hook.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hook.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hook.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        hook.tags?.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [hooks, searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col gap-6">
            {/* Title */}
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Hook Hub
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Discover and browse open source Claude Code hooks
              </p>
            </div>

            {/* Search */}
            <div className="flex justify-center">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>

            {/* Category Filter */}
            <div className="flex justify-center">
              <CategoryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing{' '}
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              {filteredHooks.length}
            </span>{' '}
            {filteredHooks.length === 1 ? 'hook' : 'hooks'}
          </p>
        </div>

        {/* Hook Grid */}
        <HookGrid hooks={filteredHooks} onHookClick={setSelectedHook} />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              A community platform for Claude Code hooks
            </p>
            <div className="flex gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                Contribute
              </a>
              <a
                href="https://claude.ai/code"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              >
                About Claude Code
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Hook Detail Modal */}
      <HookModal hook={selectedHook} onClose={() => setSelectedHook(null)} />
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useMemo, useState} from 'react';
import {ExportStudioSection} from './components/ExportStudioSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {OfflineIndicator} from './components/OfflineIndicator';
import {ProjectDetailModal} from './components/ProjectDetailModal';
import {ProjectFormModal} from './components/ProjectFormModal';
import {ProjectGrid} from './components/ProjectGrid';
import {ProjectTable} from './components/ProjectTable';
import {TopBar} from './components/TopBar';
import {WorkspaceToolbar} from './components/WorkspaceToolbar';
import {useHubStorage} from './hooks/useHubStorage';
import type {HubFilter, HubItem, HubSort, ProjectFormValues} from './types/hub';
import {filterAndSortItems, formatShortDate, getHubStats} from './utils/hubLogic';

export default function App() {
  const {
    items,
    theme,
    viewMode,
    lastSyncedAt,
    isSyncing,
    syncMessage,
    setViewMode,
    setSyncMessage,
    toggleTheme,
    addItem,
    updateItem,
    togglePin,
    deleteItem,
    replaceAllItems,
    resetToDefaults,
    syncWithGitHub,
  } = useHubStorage();

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<HubFilter>('all');
  const [sort, setSort] = useState<HubSort>('pinned');
  const [inspectingId, setInspectingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<HubItem | null>(null);

  const visibleItems = useMemo(
    () =>
      filterAndSortItems(items, {
        query: searchQuery,
        filter,
        sort,
      }),
    [items, searchQuery, filter, sort],
  );

  const stats = useMemo(() => getHubStats(items), [items]);

  const inspectingItem = useMemo(
    () => items.find((item) => item.id === inspectingId) ?? null,
    [items, inspectingId],
  );

  const lastSyncedLabel = lastSyncedAt
    ? `обновлено ${formatShortDate(lastSyncedAt)}`
    : 'локальный каталог';

  const handleOpenCreateForm = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (item: HubItem) => {
    setInspectingId(null);
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleSubmitForm = (values: ProjectFormValues, editingId?: string) => {
    if (editingId) {
      updateItem(editingId, values);
    } else {
      addItem(values);
    }
  };

  const handleQuickOpenFirstMatch = () => {
    const first = visibleItems[0];
    if (first) {
      setInspectingId(first.id);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilter('all');
  };

  const hasActiveFilters = Boolean(searchQuery.trim()) || filter !== 'all';

  return (
    <div className="min-h-screen bg-[#F6EFE1] text-[#2B1F14] transition-colors duration-150 dark:bg-[#17120E] dark:text-[#F2E7D2]">
      <TopBar onAddProject={handleOpenCreateForm} />

      <main>
        <HeroSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onQuickOpenFirstMatch={handleQuickOpenFirstMatch}
          stats={stats}
          lastSyncedLabel={lastSyncedLabel}
        />

        <section
          id="repositories"
          aria-labelledby="repositories-heading"
          className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8"
        >
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="repositories-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#2B1F14] dark:text-[#F2E7D2]"
              >
                Репозитории и приложения
              </h2>
              <p className="mt-1 text-sm text-[#614B36] dark:text-[#BFA98A]">
                Публичные проекты MixalooD с быстрым переходом к исходному коду и страницам GitHub
                Pages.
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs text-[#614B36] dark:text-[#BFA98A]">
              Показано: {visibleItems.length} из {items.length}
            </span>
          </div>

          <WorkspaceToolbar
            filter={filter}
            onFilterChange={setFilter}
            sort={sort}
            onSortChange={setSort}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            isSyncing={isSyncing}
            onSyncGitHub={syncWithGitHub}
            syncMessage={syncMessage}
            onDismissSyncMessage={() => setSyncMessage(null)}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <div className="mt-6">
            {viewMode === 'grid' ? (
              <ProjectGrid
                items={visibleItems}
                onTogglePin={togglePin}
                onInspect={(item) => setInspectingId(item.id)}
                onResetFilters={handleResetFilters}
                onAddProject={handleOpenCreateForm}
                hasActiveFilters={hasActiveFilters}
              />
            ) : (
              <ProjectTable
                items={visibleItems}
                onTogglePin={togglePin}
                onInspect={(item) => setInspectingId(item.id)}
                onResetFilters={handleResetFilters}
                onAddProject={handleOpenCreateForm}
                hasActiveFilters={hasActiveFilters}
              />
            )}
          </div>
        </section>

        <ExportStudioSection
          items={items}
          onImportItems={replaceAllItems}
          onResetDefaults={resetToDefaults}
        />
      </main>

      <Footer />
      <OfflineIndicator />

      <ProjectDetailModal
        item={inspectingItem}
        onClose={() => setInspectingId(null)}
        onEdit={handleOpenEditForm}
        onTogglePin={togglePin}
        onDelete={deleteItem}
      />

      <ProjectFormModal
        isOpen={isFormOpen}
        editingItem={editingItem}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmitForm}
      />
    </div>
  );
}

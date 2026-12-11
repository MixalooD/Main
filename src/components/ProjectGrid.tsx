import {ArrowUpRight, Bookmark, BookmarkCheck, FolderGit2, Globe, SlidersHorizontal} from 'lucide-react';
import type {HubItem, ProjectCategory} from '../types/hub';
import {formatShortDate} from '../utils/hubLogic';

interface ProjectGridProps {
  items: HubItem[];
  onTogglePin: (id: string) => void;
  onInspect: (item: HubItem) => void;
  onResetFilters: () => void;
  onAddProject: () => void;
  hasActiveFilters: boolean;
}

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  repository: 'Репозиторий',
  app: 'Приложение',
  tool: 'Инструмент',
};

export function ProjectGrid({
  items,
  onTogglePin,
  onInspect,
  onResetFilters,
  onAddProject,
  hasActiveFilters,
}: ProjectGridProps) {
  if (items.length === 0) {
    return (
      <div className="heraldic-frame rounded-xl border border-[#CBB896] bg-[#FAF4E8] px-6 py-14 text-center dark:border-[#3D3124] dark:bg-[#221B15]">
        <h3 className="font-display text-2xl font-bold text-[#2B1F14] dark:text-[#F2E7D2]">
          {hasActiveFilters ? 'По текущему запросу проекты не найдены' : 'Список проектов пока пуст'}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#614B36] dark:text-[#BFA98A]">
          {hasActiveFilters
            ? 'Попробуйте изменить текст поиска или сбросить активный фильтр категорий.'
            : 'Добавьте GitHub-репозиторий или ссылку на веб-приложение Chrome, чтобы закрепить его на главной странице.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-10 cursor-pointer items-center rounded-lg border border-[#A68B64] bg-[#FAF4E8] px-4 py-2 text-sm font-medium text-[#2B1F14] transition-colors hover:bg-[#EFE5CC] dark:border-[#5C4A36] dark:bg-[#2B221A] dark:text-[#F2E7D2] dark:hover:bg-[#352A20]"
            >
              Сбросить фильтры
            </button>
          )}
          <button
            type="button"
            onClick={onAddProject}
            className="inline-flex min-h-10 cursor-pointer items-center rounded-lg bg-[#8C2D19] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
          >
            Добавить проект
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="project-grid"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {items.map((item) => (
        <article
          key={item.id}
          data-testid={`project-card-${item.id}`}
          className="heraldic-frame group flex flex-col justify-between rounded-xl border border-[#CBB896] bg-[#FAF4E8] p-6 transition-colors hover:border-[#8C2D19]/70 dark:border-[#3D3124] dark:bg-[#221B15] dark:hover:border-[#D4A759]/70"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-xs text-[#614B36] dark:text-[#BFA98A]">
                <span>{item.visibility === 'public' ? 'Публичный' : 'Приватный'}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#8B672B] dark:text-[#D4A759]">
                  ·
                </span>
                <span>{CATEGORY_LABELS[item.category]}</span>
                {item.language && (
                  <>
                    <span aria-hidden="true" className="mx-1.5 text-[#8B672B] dark:text-[#D4A759]">
                      ·
                    </span>
                    <span>{item.language}</span>
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={() => onTogglePin(item.id)}
                aria-label={item.pinned ? `Открепить ${item.name}` : `Закрепить ${item.name}`}
                aria-pressed={item.pinned}
                className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] ${
                  item.pinned
                    ? 'text-[#8C2D19] hover:bg-[#EFE5CC] dark:text-[#D4A759] dark:hover:bg-[#2E241C]'
                    : 'text-[#8B7458] hover:bg-[#EFE5CC] hover:text-[#2B1F14] dark:text-[#8E7A60] dark:hover:bg-[#2E241C] dark:hover:text-[#F2E7D2]'
                }`}
              >
                {item.pinned ? (
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="mt-3">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#2B1F14] dark:text-[#F2E7D2]">
                {item.name}
              </h3>
              <p className="font-mono mt-1 truncate text-xs text-[#7A6247] dark:text-[#A99274]">
                {item.repoUrl
                  ? item.repoUrl.replace(/^https?:\/\//, '')
                  : item.appUrl.replace(/^https?:\/\//, '')}
              </p>
            </div>

            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4C3928] dark:text-[#D5C3AA]">
              {item.description}
            </p>
          </div>

          <div className="mt-6 border-t border-[#DFCFAF] pt-4 dark:border-[#34291E]">
            <div className="flex items-center justify-between gap-2 text-xs text-[#614B36] dark:text-[#BFA98A]">
              <span className="font-mono tabular-nums">
                Обновлён {formatShortDate(item.updatedAt)}
              </span>
              {item.stars > 0 && (
                <span className="font-mono tabular-nums">Звёзды: {item.stars}</span>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {item.repoUrl && (
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2B1F14] px-3 py-1.5 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#402E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] dark:bg-[#F2E7D2] dark:text-[#17120E] dark:hover:bg-[#FAF4E8]"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {item.appUrl && (
                <a
                  href={item.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#B8A17E] bg-[#EFE5CC]/70 px-3 py-1.5 text-xs font-medium text-[#2B1F14] transition-colors hover:border-[#8C2D19] hover:bg-[#EFE5CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] dark:border-[#4D3E2E] dark:bg-[#2B221A] dark:text-[#F2E7D2] dark:hover:border-[#D4A759] dark:hover:bg-[#352A20]"
                >
                  <Globe className="h-3.5 w-3.5 text-[#8C2D19] dark:text-[#D4A759]" aria-hidden="true" />
                  <span>Открыть</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onInspect(item)}
                aria-label={`Подробнее о ${item.name}`}
                className="ml-auto inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#614B36] transition-colors hover:bg-[#EFE5CC] hover:text-[#2B1F14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C2D19] dark:text-[#BFA98A] dark:hover:bg-[#2E241C] dark:hover:text-[#F2E7D2]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Подробнее</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

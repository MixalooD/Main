import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {HubItem} from '../types/hub';
import {buildGitCloneCommand, formatShortDate} from '../utils/hubLogic';

interface ProjectDetailModalProps {
  item: HubItem | null;
  onClose: () => void;
  onEdit: (item: HubItem) => void;
  onTogglePin: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ProjectDetailModal({
  item,
  onClose,
  onEdit,
  onTogglePin,
  onDelete,
}: ProjectDetailModalProps) {
  const [copiedClone, setCopiedClone] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setCopiedClone(false);
    setConfirmDelete(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) {
    return null;
  }

  const cloneCommand = buildGitCloneCommand(item.repoUrl);
  const issuesUrl = item.repoUrl ? `${item.repoUrl.replace(/\/+$/, '')}/issues` : '';

  const handleCopyClone = async () => {
    if (!cloneCommand) {
      return;
    }
    try {
      await navigator.clipboard.writeText(cloneCommand);
      setCopiedClone(true);
      window.setTimeout(() => setCopiedClone(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#121215]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              <span>{item.visibility === 'public' ? 'Публичный проект' : 'Приватный проект'}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{item.language || 'GitHub'}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span className="font-mono tabular-nums">ветка {item.defaultBranch}</span>
            </p>
            <h2
              id="project-detail-title"
              className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {item.name}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Закрыть карточку проекта"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {item.description}
        </p>

        {item.notes && (
          <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Личная заметка
            </div>
            <p className="mt-1">{item.notes}</p>
          </div>
        )}

        <div className="mt-6 space-y-3 border-t border-zinc-100 pt-5 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2.5">
            {item.repoUrl && (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Открыть на GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {item.appUrl && (
              <a
                href={item.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                <span>Запустить приложение</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {issuesUrl && (
              <a
                href={issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                <span>Issues</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {cloneCommand && (
            <div className="pt-2">
              <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Клонирование репозитория
              </label>
              <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950">
                <code className="min-w-0 flex-1 overflow-x-auto text-xs text-zinc-800 dark:text-zinc-200">
                  {cloneCommand}
                </code>
                <button
                  type="button"
                  onClick={handleCopyClone}
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  {copiedClone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Скопировано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Копировать</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="font-mono tabular-nums pt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Последнее обновление: {formatShortDate(item.updatedAt)}
            {item.stars > 0 ? ` · Звёзды: ${item.stars}` : ''}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onTogglePin(item.id)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {item.pinned ? (
                <>
                  <BookmarkCheck className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Открепить</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Закрепить</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onEdit(item)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Редактировать</span>
            </button>
          </div>

          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Удалить из хаба</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(item.id);
                  onClose();
                }}
                className="inline-flex min-h-9 cursor-pointer items-center rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-700"
              >
                Подтвердить удаление
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

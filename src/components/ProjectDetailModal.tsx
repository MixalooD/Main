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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A130D]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="heraldic-frame max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#A68B64] bg-[#FAF4E8] p-6 dark:border-[#5C4A36] dark:bg-[#221B15]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#614B36] dark:text-[#BFA98A]">
              <span>{item.visibility === 'public' ? 'Публичный проект' : 'Приватный проект'}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#8B672B] dark:text-[#D4A759]">
                ·
              </span>
              <span>{item.language || 'GitHub'}</span>
              <span aria-hidden="true" className="mx-1.5 text-[#8B672B] dark:text-[#D4A759]">
                ·
              </span>
              <span className="font-mono tabular-nums">ветка {item.defaultBranch}</span>
            </p>
            <h2
              id="project-detail-title"
              className="font-display mt-1 text-3xl font-bold tracking-tight text-[#2B1F14] dark:text-[#F2E7D2]"
            >
              {item.name}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Закрыть карточку проекта"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#614B36] transition-colors hover:bg-[#E6D8B8] hover:text-[#2B1F14] dark:text-[#BFA98A] dark:hover:bg-[#33291F] dark:hover:text-[#F2E7D2]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#4C3928] dark:text-[#D5C3AA]">
          {item.description}
        </p>

        {item.notes && (
          <div className="mt-4 rounded-xl border border-[#D9C79F] bg-[#EFE5CC]/75 p-4 text-sm text-[#382819] dark:border-[#3D3124] dark:bg-[#1B1510] dark:text-[#D5C3AA]">
            <div className="text-xs font-medium text-[#8B672B] dark:text-[#D4A759]">
              Личная заметка
            </div>
            <p className="mt-1">{item.notes}</p>
          </div>
        )}

        <div className="mt-6 space-y-3 border-t border-[#DFCFAF] pt-5 dark:border-[#34291E]">
          <div className="flex flex-wrap items-center gap-2.5">
            {item.repoUrl && (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#8C2D19] px-4 py-2 text-sm font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212] dark:bg-[#C44D36] dark:hover:bg-[#D45B43]"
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
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#A68B64] bg-[#EFE5CC] px-4 py-2 text-sm font-medium text-[#2B1F14] transition-colors hover:border-[#8C2D19] hover:bg-[#E6D8B8] dark:border-[#5C4A36] dark:bg-[#2B221A] dark:text-[#F2E7D2] dark:hover:border-[#D4A759]"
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
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CBB896] px-3.5 py-2 text-sm font-medium text-[#4C3928] transition-colors hover:bg-[#EFE5CC] dark:border-[#3D3124] dark:text-[#D5C3AA] dark:hover:bg-[#2B221A]"
              >
                <span>Issues</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {cloneCommand && (
            <div className="pt-2">
              <label className="text-xs font-medium text-[#614B36] dark:text-[#BFA98A]">
                Клонирование репозитория
              </label>
              <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-[#CBB896] bg-[#EFE5CC]/70 px-3 py-2 dark:border-[#3D3124] dark:bg-[#17120E]">
                <code className="min-w-0 flex-1 overflow-x-auto text-xs text-[#2B1F14] dark:text-[#F2E7D2]">
                  {cloneCommand}
                </code>
                <button
                  type="button"
                  onClick={handleCopyClone}
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-[#B8A17E] bg-[#FAF4E8] px-2.5 text-xs font-medium text-[#2B1F14] transition-colors hover:bg-[#E6D8B8] dark:border-[#4D3E2E] dark:bg-[#221B15] dark:text-[#F2E7D2] dark:hover:bg-[#33291F]"
                >
                  {copiedClone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2E5E3E] dark:text-[#8FD3A4]" aria-hidden="true" />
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

          <div className="font-mono tabular-nums pt-2 text-xs text-[#614B36] dark:text-[#BFA98A]">
            Последнее обновление: {formatShortDate(item.updatedAt)}
            {item.stars > 0 ? ` · Звёзды: ${item.stars}` : ''}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFCFAF] pt-4 dark:border-[#34291E]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onTogglePin(item.id)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#CBB896] px-3 py-1.5 text-xs font-medium text-[#2B1F14] transition-colors hover:bg-[#EFE5CC] dark:border-[#4D3E2E] dark:text-[#F2E7D2] dark:hover:bg-[#2E241C]"
            >
              {item.pinned ? (
                <>
                  <BookmarkCheck className="h-3.5 w-3.5 text-[#8C2D19] dark:text-[#D4A759]" aria-hidden="true" />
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
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#CBB896] px-3 py-1.5 text-xs font-medium text-[#2B1F14] transition-colors hover:bg-[#EFE5CC] dark:border-[#4D3E2E] dark:text-[#F2E7D2] dark:hover:bg-[#2E241C]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Редактировать</span>
            </button>
          </div>

          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#8C2D19] transition-colors hover:bg-[#F3DFD8] dark:text-[#E58A76] dark:hover:bg-[#3A211C]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Удалить из хаба</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="inline-flex min-h-9 cursor-pointer items-center rounded-lg border border-[#CBB896] px-3 py-1.5 text-xs font-medium text-[#4C3928] dark:border-[#4D3E2E] dark:text-[#D5C3AA]"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(item.id);
                  onClose();
                }}
                className="inline-flex min-h-9 cursor-pointer items-center rounded-lg bg-[#8C2D19] px-3 py-1.5 text-xs font-medium text-[#FAF4E8] transition-colors hover:bg-[#722212]"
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

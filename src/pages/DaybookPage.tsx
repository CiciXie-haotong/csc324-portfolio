import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Markdown } from '../components/Markdown';
import { PageHeader } from '../components/PageHeader';
import { daybook, daybookImageUrl, type DaybookEntry } from '../lib/content';

/** "2026-09" → "September 2026" (UTC, so the month never shifts with the reader's time zone). */
function monthLabel(yearMonth: string): string {
  const d = new Date(`${yearMonth}-01T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? 'Date TODO'
    : d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Entries grouped by month (YYYY-MM). `daybook` is already sorted newest first, so the groups are too. */
function groupByMonth(entries: DaybookEntry[]): [string, DaybookEntry[]][] {
  const groups = new Map<string, DaybookEntry[]>();
  for (const e of entries) {
    const key = e.date.slice(0, 7);
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return [...groups];
}

function EntryImages({ entry }: { entry: DaybookEntry }) {
  return (
    <div className="daybook-images">
      {entry.images.map((path, i) => {
        const full = daybookImageUrl(path);
        const page = entry.images.length > 1 ? ` (photo ${i + 1} of ${entry.images.length})` : '';
        return (
          <figure key={path} className="daybook-image">
            <a href={full} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size photo${page} in a new tab`}>
              <img
                src={daybookImageUrl(path, true)}
                srcSet={`${daybookImageUrl(path, true)} 960w, ${full} 1800w`}
                sizes="(max-width: 800px) 100vw, 760px"
                alt={`Handwritten notebook page for ${entry.title}${page}`}
                loading="lazy"
                decoding="async"
              />
            </a>
            <figcaption>
              <a href={full} target="_blank" rel="noopener noreferrer">
                Full size{page}
              </a>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function DaybookPage() {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (slug: string, isOpen: boolean) =>
    setOpen((prev) => {
      if (prev.has(slug) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(slug);
      else next.delete(slug);
      return next;
    });

  // Links like /daybook#entry-<slug> (used on competency pages) open that entry and scroll to it.
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash.startsWith('#entry-')) return;
    toggle(hash.slice('#entry-'.length), true);
    const scroll = () => document.getElementById(hash.slice(1))?.closest('li')?.scrollIntoView({ block: 'start' });
    scroll();
    // Web fonts can change the page height after the first render, so scroll again once they are ready.
    document.fonts?.ready.then(scroll);
  }, [hash]);

  return (
    <>
      <PageHeader eyebrow="Engineering daybook" title="Development log">
        <p>
          A chronological record of my learning and development throughout CSC 324, including classroom notes, technical
          exploration, project progress, and personal reflections. Newest entries first.
        </p>
      </PageHeader>

      <div className="container section">
        {daybook.length === 0 ? (
          <p className="empty-note">
            <mark className="todo">TODO</mark> No entries yet.
          </p>
        ) : (
          groupByMonth(daybook).map(([month, entries]) => (
            <section key={month} className="daybook-month" aria-labelledby={`month-${month}`}>
              <h2 id={`month-${month}`} className="daybook-month__title">
                {monthLabel(month)}
              </h2>
              <ol className="timeline">
                {entries.map((entry) => {
                  const isOpen = open.has(entry.slug);
                  return (
                    <li key={entry.slug} className="timeline__item">
                      <details
                        className="daybook-entry"
                        open={isOpen}
                        onToggle={(e) => toggle(entry.slug, e.currentTarget.open)}
                      >
                        <summary>
                          <time className="timeline__date mono" dateTime={entry.date}>
                            {entry.date || 'Date TODO'}
                          </time>
                          <h3 id={`entry-${entry.slug}`} className="timeline__title">
                            {entry.title}
                          </h3>
                        </summary>
                        {/* Rendered only while open, so closed entries load no images. */}
                        {isOpen && (
                          <div className="daybook-entry__body">
                            {entry.source && <p className="timeline__source">Source: {entry.source}</p>}
                            {entry.records && <p className="timeline__source">Related records: {entry.records}</p>}
                            {entry.images.length > 0 && <EntryImages entry={entry} />}
                            {entry.body.trim() && <Markdown source={entry.body} />}
                          </div>
                        )}
                      </details>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))
        )}
      </div>
    </>
  );
}

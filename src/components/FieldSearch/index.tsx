import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {useLocation} from '@docusaurus/router';

type Document = {
  url: string;
  title: string;
  description: string;
  aliases: string;
  body: string;
};

function rank(doc: Document, query: string, terms: string[]): number {
  const heading = [doc.title, doc.aliases].join(' ').toLowerCase();
  const summary = doc.description.toLowerCase();
  const text = `${heading} ${summary} ${doc.body}`;
  if (!terms.every((term) => text.includes(term))) return 0;
  return (
    1 +
    (heading.includes(query) ? 30 : 0) +
    terms.reduce(
      (points, term) =>
        points + (heading.includes(term) ? 8 : summary.includes(term) ? 3 : 0),
      0,
    )
  );
}

export default function FieldSearch({
  searchConfig,
}: {
  searchConfig: {indexPath: string};
}) {
  const indexUrl = useBaseUrl(searchConfig.indexPath);
  const [searchIndex, setSearchIndex] = useState<Document[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const searchUrl = useBaseUrl('/search');
  const {search} = useLocation();
  const isBrowser = useIsBrowser();
  const query = isBrowser
    ? (new URLSearchParams(search).get('q') ?? '').trim().slice(0, 120)
    : '';
  const shouldLoad = Boolean(query) && searchIndex === null;
  useEffect(() => {
    if (!shouldLoad) return;
    const controller = new AbortController();
    fetch(indexUrl, {signal: controller.signal})
      .then((response) => {
        if (!response.ok) throw new Error('Search index unavailable');
        return response.json();
      })
      .then((index: Document[]) => {
        if (!controller.signal.aborted) setSearchIndex(index);
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadFailed(true);
      });
    return () => controller.abort();
  }, [attempt, indexUrl, shouldLoad]);
  const normalized = query.toLowerCase().replace(/\s+/g, ' ');
  const terms =
    normalized.match(/[\p{L}\p{N}]+(?:[./-][\p{L}\p{N}]+)*/gu) ?? [];
  const ranked =
    searchIndex && terms.length
      ? searchIndex
          .map((doc) => ({doc, score: rank(doc, normalized, terms)}))
          .filter(({score}) => score > 0)
          .sort(
            (a, b) =>
              b.score - a.score || a.doc.title.localeCompare(b.doc.title),
          )
      : [];

  return (
    <Layout
      title="Search the field guides"
      description="Find connector families, part numbers, and field procedures across both tracks."
    >
      <main className="container padding-vert--lg cn-field-search">
        <h1>Search the field guides</h1>
        <form action={searchUrl} role="search" method="get">
          <label htmlFor="field-query">Part number, family, or task</label>
          <div className="cn-field-search-controls">
            <input
              key={query}
              id="field-query"
              type="search"
              name="q"
              defaultValue={query}
              maxLength={120}
              required
            />
            <button type="submit" className="button button--primary">
              Search
            </button>
          </div>
        </form>
        {query ? (
          <section aria-label="Search results">
            <p role="status">
              {loadFailed && !searchIndex
                ? 'Search is temporarily unavailable.'
                : !searchIndex
                  ? 'Loading search index…'
                  : ranked.length === 0
                    ? 'No matches. Try a family name or fewer terms.'
                    : `${ranked.length} ${ranked.length === 1 ? 'result' : 'results'} for “${query}”${ranked.length > 20 ? ' (top 20 shown)' : ''}`}
            </p>
            {loadFailed && !searchIndex && (
              <button
                type="button"
                className="button button--secondary"
                onClick={() => {
                  setLoadFailed(false);
                  setAttempt((previous) => previous + 1);
                }}
              >
                Retry search
              </button>
            )}
            <ol>
              {ranked.slice(0, 20).map(({doc}) => (
                <li key={doc.url}>
                  <Link to={doc.url}>{doc.title}</Link>
                  {doc.description && <p>{doc.description}</p>}
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <p>
            Try <Link to="/search?q=DT06">DT06</Link>,{' '}
            <Link to="/search?q=W3S">W3S</Link>, or{' '}
            <Link to="/search?q=JST%202.54">JST 2.54</Link>.
          </p>
        )}
      </main>
    </Layout>
  );
}

/* Entry for the single-file build (vite.singlefile.config.ts): the same pages as
   the React Router site, but with hash routing so they work from file://. */
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, ScrollRestoration, createHashRouter, useMatches } from 'react-router';
import type { MetaFunction } from 'react-router';
import App, { ErrorBoundary, meta as rootMeta } from './root';
import ScorePage, { meta as scoreMeta } from './pages/ScorePage';
import MethodsPage, { meta as methodsMeta } from './pages/MethodsPage';
import WorkupPage, { meta as workupMeta } from './pages/WorkupPage';
import NotFound from './pages/NotFound';
import favicon from '../public/favicon.svg?inline';

/** The `<title>` a route module's meta export sets (they ignore their arguments). */
function titleOf(meta: MetaFunction) {
  for (const descriptor of meta(undefined as never) ?? []) {
    if ('title' in descriptor) return String(descriptor.title);
  }
  return undefined;
}

/* Framework mode renders the meta exports into <head>; here only the title matters. */
function Root() {
  const matches = useMatches();
  const title = matches
    .map((match) => (match.handle as { title?: string } | undefined)?.title)
    .findLast(Boolean);

  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  return (
    <>
      <App />
      <ScrollRestoration />
    </>
  );
}

// Added here rather than in singlefile.html, where Vite would not inline it.
const icon = document.createElement('link');
icon.rel = 'icon';
icon.type = 'image/svg+xml';
icon.href = favicon;
document.head.append(icon);

const router = createHashRouter([
  {
    path: '/',
    Component: Root,
    ErrorBoundary,
    handle: { title: titleOf(rootMeta) },
    children: [
      { index: true, Component: ScorePage, handle: { title: titleOf(scoreMeta) } },
      { path: 'methods', Component: MethodsPage, handle: { title: titleOf(methodsMeta) } },
      { path: 'workup', Component: WorkupPage, handle: { title: titleOf(workupMeta) } },
      { path: '*', Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

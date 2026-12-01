import { Suspense } from 'react';
import { connection } from 'next/server';

/**
 * Cache Components requires an intentional dynamic boundary when
 * `generateMetadata` reads runtime data (`headers()` / `x-locale`) while the
 * rest of the route is otherwise fully prerenderable.
 *
 * Renders nothing. Keep inside Suspense so the static shell still prerenders.
 */
async function Connection() {
  await connection();
  return null;
}

export default function RuntimeMetadataMarker() {
  return (
    <Suspense fallback={null}>
      <Connection />
    </Suspense>
  );
}

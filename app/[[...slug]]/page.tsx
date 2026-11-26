import Redirector from '@/components/Redirector';
import { getRedirectConfig } from '@/lib/config';

export const dynamic = 'force-dynamic';

export default function CatchAllPage() {
  const { targetUrl, redirectDurationMs } = getRedirectConfig();

  return (
    <Redirector
      targetUrlBase={targetUrl}
      redirectDurationMs={redirectDurationMs}
    />
  );
}

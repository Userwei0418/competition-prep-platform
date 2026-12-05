import CompetitionCenter from '../components/competition/center';
import { todayInChina } from '../lib/ledger';

export const dynamic = 'force-dynamic';

export default function Home() {
  return <CompetitionCenter date={todayInChina()} />;
}

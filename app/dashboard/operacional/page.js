import { seedData } from '@/data/seed';
import { DashboardOperacionalClient } from '@/components/DashboardClient';
export default function Page(){return <DashboardOperacionalClient seed={seedData} />}

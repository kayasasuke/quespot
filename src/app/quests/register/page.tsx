import CreateQuestForm from '@/components/quests/CreateQuestForm';
import { DrizzleSpotRepository } from '@/modules/spots/infrastructure/drizzle-spot-repository';
export const dynamic = 'force-dynamic';
export default async function RegisterQuestPage() {
  return <CreateQuestForm spots={await new DrizzleSpotRepository().findMany()} />;
}

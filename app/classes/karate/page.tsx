import { ClassDetail } from '@/components/programs';
import { pageMetadata } from '@/components/ui';
import { classes } from '@/lib/site';
export const metadata = pageMetadata('/classes/karate', classes.find(item => item.id==='karate')!.description);
export default function Page() { return <ClassDetail kind="karate"/>; }

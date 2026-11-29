import { ClassDetail } from '@/components/programs';
import { pageMetadata } from '@/components/ui';
import { classes } from '@/lib/site';
export const metadata = pageMetadata('/classes/yoga', classes.find(item => item.id==='yoga')!.description);
export default function Page() { return <ClassDetail kind="yoga"/>; }

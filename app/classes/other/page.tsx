import { ClassDetail } from '@/components/programs';
import { pageMetadata } from '@/components/ui';
import { classes } from '@/lib/site';
export const metadata = pageMetadata('/classes/other', classes.find(item => item.id==='other')!.description);
export default function Page() { return <ClassDetail kind="other"/>; }

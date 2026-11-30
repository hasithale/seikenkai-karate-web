import { permanentRedirect } from 'next/navigation';
import { classHref } from '@/lib/site';

export default function Page() {
  permanentRedirect(classHref('other'));
}

import { Action } from '@/components/ui';
export default function NotFound() {
  return <section className="wrap section missing"><p className="eyebrow">Seikenkai Karate Team</p><h1>Page not found</h1><p>The page you’re looking for may have moved.</p><Action href="/">Return Home</Action></section>;
}

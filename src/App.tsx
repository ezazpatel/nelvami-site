import type { ComponentType } from 'react';
import { PathProvider } from '@/lib/router';
import { BookingProvider } from '@/components/booking';
import { Shell } from '@/components/site';
import Home from '@/views/home';
import HowItWorks from '@/views/how-it-works';
import Pricing from '@/views/pricing';
import Security from '@/views/security';
import About from '@/views/about';
import Book from '@/views/book';
import NotFound from '@/views/not-found';

const VIEWS: Record<string, ComponentType> = {
  home: Home,
  'how-it-works': HowItWorks,
  pricing: Pricing,
  security: Security,
  about: About,
  book: Book,
  'not-found': NotFound,
};

// One island per page: Astro renders it to full HTML at build time, then the browser hydrates it.
export default function App({ view, path }: { view: string; path: string }) {
  const View = VIEWS[view] ?? NotFound;
  return (
    <PathProvider path={path}>
      <BookingProvider>
        <Shell>
          <View />
        </Shell>
      </BookingProvider>
    </PathProvider>
  );
}

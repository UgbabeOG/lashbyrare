import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { MainNav } from '@/components/main-nav';
import { Icons } from '@/components/icons';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-primary/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Link href="/" className="flex items-center space-x-2 text-primary-foreground">
          <Icons.logo className="h-8 w-8" />
          <span className="font-bold font-headline text-lg">Lash by Rare</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <MainNav />
          <div className="flex items-center space-x-2">
            <Button asChild variant="ghost" className="hidden md:inline-flex text-primary-foreground hover:bg-white/20 hover:text-primary-foreground">
                <Link href="/login">Login</Link>
            </Button>
            <Button asChild className="bg-white text-primary-foreground hover:bg-white/90">
                <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

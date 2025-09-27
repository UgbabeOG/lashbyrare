'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();

  const routes = [
    { href: '/services', label: 'Services' },
    { href: '/book', label: 'Book Now' },
    { href: '/dashboard', label: 'My Dashboard'},
  ];

  return (
    <nav className={cn('hidden md:flex items-center space-x-4 lg:space-x-6', className)} {...props}>
      {routes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary-foreground/80',
            pathname === route.href ? 'text-primary-foreground' : 'text-primary-foreground/60'
          )}
        >
          {route.label}
        </Link>
      ))}
    </nav>
  );
}

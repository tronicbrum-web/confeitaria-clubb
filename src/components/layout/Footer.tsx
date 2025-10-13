'use client';

import Link from 'next/link';
import { Users, BookOpen, ShoppingBag, Gift, GraduationCap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  {
    href: 'https://chat.whatsapp.com/LcjhFegAOr44Fa20j7Euc9',
    label: 'Comunidade',
    icon: Users,
    external: true,
  },
  {
    href: '/dashboard',
    label: 'Livros',
    icon: BookOpen,
  },
  {
    href: '/courses',
    label: 'Cursos',
    icon: GraduationCap,
  },
  {
    href: '/store',
    label: 'Loja',
    icon: ShoppingBag,
  },
  {
    href: '/offers',
    label: 'Ofertas',
    icon: Gift,
  },
];

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="fixed bottom-0 left-0 z-50 w-full border-t bg-background/95 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-start overflow-x-auto px-4">
        <nav className="flex flex-row items-center gap-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={cn(
                  'flex flex-col items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex-shrink-0 w-20',
                  isActive && 'text-primary'
                )}
              >
                <item.icon className="h-6 w-6" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}

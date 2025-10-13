import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  icon?: boolean;
};


export function Logo({ className, icon = false }: LogoProps) {
  return (
    <div className={cn('flex flex-col items-center leading-none', className)}>
      <span className="font-logo text-3xl font-bold text-primary tracking-wider">
        CONFEITARIA
      </span>
      <span className="font-logo text-3xl font-bold text-primary tracking-wider -mt-2">
        PREMIUM
      </span>
    </div>
  );
}

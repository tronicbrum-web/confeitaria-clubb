import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

const WhiskIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M8 18a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M14 18a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M12 4v12" />
      <path d="M16 16.5c-1-1-2-2.5-2-4" />
      <path d="M8 16.5c1-1 2-2.5 2-4" />
      <path d="M10 4a2 2 0 0 1 4 0" />
      <path d="m16 4-3 6" />
      <path d="m8 4 3 6" />
    </svg>
  );

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <WhiskIcon className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline text-foreground">
        Confeitaria Club
      </span>
    </div>
  );
}

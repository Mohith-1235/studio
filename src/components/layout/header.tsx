import { Logo } from '@/components/icons';

export function Header() {
  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Logo />
          <h1 className="font-headline text-2xl font-bold text-primary">
            SwasthyaMitra
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <p className="hidden text-sm text-muted-foreground md:block">Your AI Health Companion</p>
        </div>
      </div>
    </header>
  );
}

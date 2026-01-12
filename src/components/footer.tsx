import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-primary" />
          <p className="text-lg font-bold font-headline">ForgeFlow</p>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} ForgeFlow. Execution is everything.
        </p>
      </div>
    </footer>
  );
}

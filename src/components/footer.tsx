import Link from 'next/link';
import { Package } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link href="/" className="flex items-center gap-2 text-xl font-headline font-bold">
              <Package className="h-7 w-7 text-primary" />
              <span>conexlocal</span>
            </Link>
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} conexlocal. Todos os direitos reservados.
          </p>
           <nav className="flex gap-4">
             <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">Início</Link>
             <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Sobre</Link>
             <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contato</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

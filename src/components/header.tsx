import Link from 'next/link';
import { Package } from 'lucide-react';
import CartIcon from './cart-icon';
import AuthButton from './auth-button';
import {
  FirebaseClientProvider
} from '@/firebase';

export default function Header() {
  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-headline font-bold">
              <Package className="h-7 w-7 text-primary" />
              <span>Conexão Local</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
             <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Catálogo
            </Link>
             <Link href="/dashboard/orders" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Painel do Vendedor
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <FirebaseClientProvider>
                <AuthButton />
            </FirebaseClientProvider>
            <CartIcon />
          </div>
        </div>
      </div>
    </header>
  );
}

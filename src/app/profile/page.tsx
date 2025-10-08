'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useAuth, useFirestore } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { signOut } from 'firebase/auth';

type UserAccount = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profileId: string;
};

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const userAccountRef = user ? doc(firestore, 'userAccounts', user.uid) : null;
  const { data: userAccount, isLoading: isAccountLoading } = useDoc<UserAccount>(userAccountRef);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
    }
    router.push('/');
  };
  
  if (isUserLoading || isAccountLoading || !user) {
    return (
      <div className="container mx-auto py-8">
        <Card className="w-full max-w-2xl mx-auto">
          <CardHeader>
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={user.photoURL || undefined} />
                    <AvatarFallback className="text-3xl">
                        {userAccount?.firstName?.charAt(0)}
                        {userAccount?.lastName?.charAt(0)}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-3xl font-headline">
                        Olá, {userAccount?.firstName || 'Usuário'}!
                    </CardTitle>
                    <CardDescription>
                        Bem-vindo ao seu perfil.
                    </CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h3 className="font-semibold">Nome</h3>
            <p className="text-muted-foreground">{userAccount?.firstName} {userAccount?.lastName}</p>
          </div>
           <div className="space-y-2">
            <h3 className="font-semibold">Email</h3>
            <p className="text-muted-foreground">{userAccount?.email}</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Sair
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

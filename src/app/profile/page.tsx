'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useAuth, useFirestore, useMemoFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { signOut } from 'firebase/auth';
import { User, Edit3, MapPin, BookOpen, Phone, ShoppingBag } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { orders } from '@/lib/data';
import OrderStatusBadge from '@/components/order-status-badge';
import ProfileEditForm from '@/components/profile-edit-form';

type UserAccount = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profileId: string;
};

type UserProfile = {
  id: string;
  bio: string;
  profilePictureUrl: string;
  location: string;
  phone: string;
}

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const userAccountRef = useMemoFirebase(() => user ? doc(firestore, 'userAccounts', user.uid) : null, [user, firestore]);
  const { data: userAccount, isLoading: isAccountLoading } = useDoc<UserAccount>(userAccountRef);
  
  const userProfileRef = useMemoFirebase(() => userAccount ? doc(firestore, 'userProfiles', userAccount.profileId) : null, [userAccount, firestore]);
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
    }
    router.push('/');
  };
  
  const handleProfileUpdate = () => {
    setIsEditing(false);
    // Optionally re-fetch data here if useDoc doesn't re-fetch automatically on cache changes.
    // For this app, `revalidatePath` in the server action should suffice for subsequent loads,
    // and the real-time listener of useDoc should update the view.
  };
  
  if (isUserLoading || isAccountLoading || isProfileLoading || !user) {
    return (
      <div className="container mx-auto py-8">
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <div className="flex items-center gap-4">
                <Skeleton className="h-24 w-24 rounded-full" />
                <div className='space-y-2'>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-64" />
                </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-10 w-32" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  const userOrders = orders.filter(order => order.customerName.includes(userAccount?.firstName || ''));

  return (
    <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b pb-4">
              <div className="flex items-center gap-6">
                  <Avatar className="h-28 w-28 border-4 border-primary">
                      <AvatarImage src={userProfile?.profilePictureUrl || user.photoURL || 'https://i.ibb.co/zTYn20VW/Pin-by-Hei-Cheon-on-K-Profile-picture-Whatsapp-profile-picture-Creative-profile-picture.jpg'} />
                      <AvatarFallback className="text-4xl">
                          {userAccount?.firstName?.charAt(0)}
                          {userAccount?.lastName?.charAt(0)}
                      </AvatarFallback>
                  </Avatar>
                  <div>
                      <CardTitle className="text-3xl font-headline">
                          {userAccount?.firstName} {userAccount?.lastName}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-2">
                          <Phone className="h-4 w-4" />
                          {userProfile?.phone || '81940028922'}
                      </CardDescription>
                       <CardDescription className="flex items-center gap-2 mt-1">
                          {userAccount?.email}
                      </CardDescription>
                  </div>
              </div>
              <div className="flex gap-2 self-start md:self-center">
                  <Button onClick={() => setIsEditing(true)}>
                      <Edit3 className="mr-2 h-4 w-4" />
                      Editar Perfil
                  </Button>
                  <Button onClick={handleLogout} variant="ghost">
                      Sair
                  </Button>
              </div>
          </CardHeader>
          <CardContent className="pt-6">
              <div className="space-y-8">
                  <div className="space-y-4">
                       <h3 className="font-semibold text-lg flex items-center gap-2">
                          <BookOpen className="h-5 w-5 text-primary" />
                          Sobre
                      </h3>
                      <p className="text-muted-foreground max-w-prose">{userProfile?.bio || 'Nenhuma biografia adicionada.'}</p>
                  </div>
                   <div className="space-y-4">
                       <h3 className="font-semibold text-lg flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          Localização
                      </h3>
                      <p className="text-muted-foreground">{userProfile?.location || 'pernambuco'}</p>
                  </div>

                  <Separator className="my-12" />

                  <div>
                      <h3 className="text-xl font-headline font-semibold mb-4 flex items-center gap-2">
                         <ShoppingBag className="h-5 w-5" /> Histórico de Pedidos
                      </h3>
                      {userOrders.length > 0 ? (
                           <div className="space-y-4">
                              {userOrders.map(order => (
                                  <div key={order.id} className="border rounded-lg p-4 flex justify-between items-center">
                                      <div>
                                          <p className="font-semibold">Pedido #{order.id}</p>
                                          <p className="text-sm text-muted-foreground">
                                              Data: {new Date(order.date).toLocaleDateString('pt-BR')}
                                          </p>
                                      </div>
                                       <p className="font-medium">R$ {order.total.toFixed(2)}</p>
                                      <OrderStatusBadge status={order.status} />
                                  </div>
                              ))}
                          </div>
                      ) : (
                          <p className="text-muted-foreground">Você ainda não fez nenhum pedido.</p>
                      )}
                  </div>
              </div>
          </CardContent>
        </Card>
      </div>
      {isEditing && (
        <ProfileEditForm 
            userAccount={userAccount} 
            userProfile={userProfile} 
            onClose={handleProfileUpdate}
        />
      )}
    </>
  );
}

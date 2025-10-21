'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useAuth, useFirestore, useMemoFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { signOut } from 'firebase/auth';
import { User, Edit3, MapPin, BookOpen, Phone, ShoppingBag, LogOut } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { orders as initialOrdersData } from '@/lib/data';
import OrderStatusBadge from '@/components/order-status-badge';
import ProfileEditForm from '@/components/profile-edit-form';
import type { Order } from '@/lib/types';
import OrderActions from '@/components/order-actions';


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
  const [orders, setOrders] = useState<Order[]>(initialOrdersData);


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
  };

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };
  
  if (isUserLoading || isAccountLoading || isProfileLoading || !user) {
    return (
      <div className="container mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="md:col-span-1">
                <Card>
                    <CardHeader className='items-center text-center'>
                        <Skeleton className="h-24 w-24 rounded-full" />
                        <div className='space-y-2 mt-4'>
                            <Skeleton className="h-6 w-40" />
                            <Skeleton className="h-4 w-48" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-8 w-full" />
                         <Skeleton className="h-8 w-full" />
                    </CardContent>
                </Card>
           </div>
            <div className="md:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-32" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-20 w-full" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-48" />
                    </CardHeader>
                    <CardContent>
                         <Skeleton className="h-24 w-full" />
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    );
  }
  
  const userOrders = orders.filter(order => order.customerName.includes(userAccount?.firstName || ''));

  return (
    <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-1">
                <Card className="text-center">
                    <CardHeader className="items-center">
                         <Avatar className="h-28 w-28 border-4 border-primary">
                            <AvatarImage src={userProfile?.profilePictureUrl || user.photoURL || 'https://i.ibb.co/zTYn20VW/Pin-by-Hei-Cheon-on-K-Profile-picture-Whatsapp-profile-picture-Creative-profile-picture.jpg'} />
                            <AvatarFallback className="text-4xl">
                                {userAccount?.firstName?.charAt(0)}
                                {userAccount?.lastName?.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <CardTitle className="text-2xl font-headline mt-4">
                            {userAccount?.firstName} {userAccount?.lastName}
                        </CardTitle>
                        <CardDescription>
                            {userAccount?.email}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <Button onClick={() => setIsEditing(true)} className="w-full">
                            <Edit3 className="mr-2 h-4 w-4" />
                            Editar Perfil
                        </Button>
                        <Button onClick={handleLogout} variant="outline" className="w-full">
                            <LogOut className="mr-2 h-4 w-4" />
                            Sair
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                         <CardTitle className="flex items-center gap-2 font-headline">
                             <User className="h-5 w-5 text-primary" />
                             Informações do Perfil
                         </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-muted-foreground">
                        <div className="flex items-center gap-4">
                            <Phone className="h-5 w-5"/>
                            <span>{userProfile?.phone || '81940028922'}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <MapPin className="h-5 w-5"/>
                             <span>{userProfile?.location || 'pernambuco'}</span>
                        </div>
                        <div className="flex items-start gap-4">
                            <BookOpen className="h-5 w-5 mt-1 flex-shrink-0"/>
                             <p className="max-w-prose">{userProfile?.bio || 'Nenhuma biografia adicionada.'}</p>
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                         <CardTitle className="flex items-center gap-2 font-headline">
                            <ShoppingBag className="h-5 w-5 text-primary" />
                            Histórico de Pedidos
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                         {userOrders.length > 0 ? (
                           <div className="space-y-4">
                              {userOrders.map(order => (
                                  <div key={order.id} className="border rounded-lg p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                                      <div className="flex-1">
                                          <p className="font-semibold">Pedido #{order.id}</p>
                                          <p className="text-sm text-muted-foreground">
                                              Data: {new Date(order.date).toLocaleDateString('pt-BR')}
                                          </p>
                                           <p className="font-medium sm:hidden mt-2">R$ {order.total.toFixed(2)}</p>
                                      </div>
                                       <div className="flex items-center gap-4">
                                            <p className="font-medium hidden sm:block">R$ {order.total.toFixed(2)}</p>
                                            <OrderStatusBadge status={order.status} />
                                            <OrderActions
                                                orderId={order.id}
                                                currentStatus={order.status}
                                                onStatusChange={handleStatusChange}
                                            />
                                       </div>
                                  </div>
                              ))}
                          </div>
                        ) : (
                          <p className="text-muted-foreground text-center py-4">Você ainda não fez nenhum pedido.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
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

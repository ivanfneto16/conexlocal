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
import { User, Edit3, MapPin, BookOpen, ShoppingBag, Phone, Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { orders } from '@/lib/data';
import OrderStatusBadge from '@/components/order-status-badge';
import ProfileEditForm from '@/components/profile-edit-form';
import DeleteProfileDialog from '@/components/delete-profile-dialog';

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
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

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
    <DeleteProfileDialog
      isOpen={isDeleteDialogOpen}
      onOpenChange={setIsDeleteDialogOpen}
      userAccountId={userAccount?.id}
      profileId={userAccount?.profileId}
    />
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
                <Avatar className="h-24 w-24 border-2 border-primary">
                    <AvatarImage src={userProfile?.profilePictureUrl || user.photoURL || undefined} />
                    <AvatarFallback className="text-4xl">
                        {userAccount?.firstName?.charAt(0)}
                        {userAccount?.lastName?.charAt(0)}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-3xl font-headline">
                        {userAccount?.firstName} {userAccount?.lastName}
                    </CardTitle>
                    <CardDescription>
                        {userAccount?.email}
                    </CardDescription>
                </div>
            </div>
            <div className="flex gap-2 self-start md:self-center">
                <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "default" : "outline"}>
                    <Edit3 className="mr-2 h-4 w-4" />
                    {isEditing ? 'Visualizar Perfil' : 'Editar Perfil'}
                </Button>
                <Button onClick={handleLogout} variant="ghost">
                    Sair
                </Button>
                 <Button onClick={() => setIsDeleteDialogOpen(true)} variant="destructive" size="icon">
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Excluir Perfil</span>
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            {isEditing ? (
                <ProfileEditForm 
                    userAccount={userAccount} 
                    userProfile={userProfile} 
                    onSuccess={() => setIsEditing(false)}
                />
            ) : (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                         <div className="flex items-start gap-4">
                            <User className="h-6 w-6 text-muted-foreground mt-1" />
                            <div>
                                <h3 className="font-semibold">Nome Completo</h3>
                                <p className="text-muted-foreground">{userAccount?.firstName} {userAccount?.lastName}</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-muted-foreground mt-1" />
                            <div>
                                <h3 className="font-semibold">Localização</h3>
                                <p className="text-muted-foreground">{userProfile?.location || 'Não informado'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="h-6 w-6 text-muted-foreground mt-1" />
                            <div>
                                <h3 className="font-semibold">Telefone</h3>
                                <p className="text-muted-foreground">{userProfile?.phone || 'Não informado'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 col-span-full">
                            <BookOpen className="h-6 w-6 text-muted-foreground mt-1" />
                            <div>
                                <h3 className="font-semibold">Sobre</h3>
                                <p className="text-muted-foreground max-w-prose">{userProfile?.bio || 'Nenhuma biografia adicionada.'}</p>
                            </div>
                        </div>
                    </div>
                    <Separator />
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
            )}
        </CardContent>
      </Card>
    </div>
    </>
  );
}

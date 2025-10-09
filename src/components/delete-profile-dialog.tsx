'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { deleteUser } from 'firebase/auth';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { deleteUserProfile } from '@/app/profile/actions';

interface DeleteProfileDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  userAccountId?: string;
  profileId?: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <AlertDialogAction asChild>
      <Button type="submit" variant="destructive" disabled={pending}>
        {pending ? 'Excluindo...' : 'Sim, excluir permanentemente'}
      </Button>
    </AlertDialogAction>
  );
}

export default function DeleteProfileDialog({
  isOpen,
  onOpenChange,
  userAccountId,
  profileId,
}: DeleteProfileDialogProps) {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const [state, formAction] = useFormState(deleteUserProfile, { success: false, message: '' });

  useEffect(() => {
    if (state.success) {
      const currentUser = auth.currentUser;
      if (currentUser) {
        deleteUser(currentUser)
          .then(() => {
            toast({
              title: 'Perfil Excluído',
              description: 'Sua conta foi removida permanentemente.',
            });
            router.push('/');
          })
          .catch(error => {
            console.error('Error deleting auth user:', error);
            toast({
              title: 'Erro',
              description: 'Não foi possível excluir sua conta de autenticação. Por favor, entre em contato com o suporte.',
              variant: 'destructive',
            });
          });
      } else {
         router.push('/');
      }
    } else if (state.message && !state.success) {
      toast({
        title: 'Erro ao Excluir Perfil',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, auth, router, toast]);

  if (!userAccountId || !profileId) {
    return null;
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <form action={formAction}>
          <input type="hidden" name="userAccountId" value={userAccountId} />
          <input type="hidden" name="profileId" value={profileId} />
          <AlertDialogHeader>
            <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. Isso excluirá permanentemente sua conta e removerá seus dados de nossos servidores.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-4">
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <SubmitButton />
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}

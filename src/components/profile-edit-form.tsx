"use client";

import { useForm } from 'react-hook-form';
import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateUserProfile } from '@/app/profile/actions';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const profileUpdateSchema = z.object({
  firstName: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  lastName: z.string().min(2, "O sobrenome deve ter pelo menos 2 caracteres."),
  bio: z.string().max(200, "A biografia não pode exceder 200 caracteres.").optional(),
  location: z.string().max(50, "A localização não pode exceder 50 caracteres.").optional(),
});

type ProfileFormValues = z.infer<typeof profileUpdateSchema>;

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
}

interface ProfileEditFormProps {
    userAccount: UserAccount | null;
    userProfile: UserProfile | null;
    onSuccess: () => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Salvando...' : 'Salvar Alterações'}
    </Button>
  );
}

export default function ProfileEditForm({ userAccount, userProfile, onSuccess }: ProfileEditFormProps) {
  const { toast } = useToast();
  
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      firstName: userAccount?.firstName || '',
      lastName: userAccount?.lastName || '',
      bio: userProfile?.bio || '',
      location: userProfile?.location || '',
    },
  });

  const [state, formAction] = useFormState(updateUserProfile, { success: false, message: '', errors: {} });

  useEffect(() => {
    if (state.success) {
      toast({ title: "Sucesso!", description: state.message });
      onSuccess();
    } else if (state.message && state.errors) {
      toast({ title: "Erro na Atualização", description: state.message, variant: 'destructive' });
    }
  }, [state, onSuccess, toast]);

  if (!userAccount || !userProfile) return null;

  return (
    <form action={formAction} className="space-y-6">
        <input type="hidden" name="profileId" value={userProfile.id} />
        <input type="hidden" name="userAccountId" value={userAccount.id} />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="firstName">Nome</Label>
                <Input id="firstName" {...form.register('firstName')} />
                {form.formState.errors.firstName && <p className="text-sm text-destructive">{form.formState.errors.firstName.message}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="lastName">Sobrenome</Label>
                <Input id="lastName" {...form.register('lastName')} />
                {form.formState.errors.lastName && <p className="text-sm text-destructive">{form.formState.errors.lastName.message}</p>}
            </div>
        </div>

        <div className="space-y-2">
            <Label htmlFor="location">Localização</Label>
            <Input id="location" placeholder="Ex: São Paulo, SP" {...form.register('location')} />
            {form.formState.errors.location && <p className="text-sm text-destructive">{form.formState.errors.location.message}</p>}
        </div>

        <div className="space-y-2">
            <Label htmlFor="bio">Sobre você</Label>
            <Textarea id="bio" placeholder="Conte-nos um pouco sobre você..." {...form.register('bio')} />
            {form.formState.errors.bio && <p className="text-sm text-destructive">{form.formState.errors.bio.message}</p>}
        </div>
        
        <SubmitButton />
    </form>
  );
}

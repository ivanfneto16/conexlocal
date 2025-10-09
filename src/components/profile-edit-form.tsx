"use client";

import { useForm } from 'react-hook-form';
import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useState, useRef } from 'react';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateUserProfile } from '@/app/profile/actions';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { User } from 'lucide-react';

const profileUpdateSchema = z.object({
  firstName: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  lastName: z.string().min(2, "O sobrenome deve ter pelo menos 2 caracteres."),
  bio: z.string().max(200, "A biografia não pode exceder 200 caracteres.").optional(),
  location: z.string().max(50, "A localização não pode exceder 50 caracteres.").optional(),
  phone: z.string().max(20, "O telefone não pode exceder 20 caracteres.").optional(),
  profilePicture: z.any().optional(),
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
  phone: string;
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
  const [previewImage, setPreviewImage] = useState<string | null>(userProfile?.profilePictureUrl || null);
  const hiddenPictureInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileUpdateSchema),
    defaultValues: {
      firstName: userAccount?.firstName || '',
      lastName: userAccount?.lastName || '',
      bio: userProfile?.bio || '',
      location: userProfile?.location || '',
      phone: userProfile?.phone || '',
    },
  });

  const [state, formAction] = useFormState(updateUserProfile, { success: false, message: '', errors: {} });

  useEffect(() => {
    if (state.success) {
      toast({ title: "Sucesso!", description: state.message });
      onSuccess();
    } else if (state.message && state.errors && Object.keys(state.errors).length > 0) {
      toast({ title: "Erro na Atualização", description: state.message, variant: 'destructive' });
    }
  }, [state, onSuccess, toast]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        form.setValue('profilePicture', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!userAccount || !userProfile) return null;

  return (
    <form action={formAction} className="space-y-6">
        <input type="hidden" name="profileId" value={userProfile.id} />
        <input type="hidden" name="userAccountId" value={userAccount.id} />
        <input type="hidden" {...form.register('profilePicture')} />

        <div className="flex items-center gap-4">
            <Avatar className="h-24 w-24 border-2 border-primary">
                {previewImage ? (
                  <AvatarImage src={previewImage} alt="Pré-visualização da imagem de perfil" />
                ) : (
                  <AvatarImage src={userProfile.profilePictureUrl} alt="Imagem de perfil" />
                )}
                <AvatarFallback className="text-4xl">
                    <User className="h-10 w-10" />
                </AvatarFallback>
            </Avatar>
            <div>
              <Button type="button" variant="outline" onClick={() => hiddenPictureInputRef.current?.click()}>
                  Mudar Foto
              </Button>
              <p className="text-xs text-muted-foreground mt-2">JPG, PNG, ou WEBP. Máx 5MB.</p>
              <input 
                  type="file" 
                  ref={hiddenPictureInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                  accept="image/jpeg,image/png,image/webp"
              />
            </div>
        </div>
        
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
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="location">Localização</Label>
                <Input id="location" placeholder="Ex: São Paulo, SP" {...form.register('location')} />
                {form.formState.errors.location && <p className="text-sm text-destructive">{form.formState.errors.location.message}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <Input id="phone" placeholder="(11) 99999-9999" {...form.register('phone')} />
                {form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}
            </div>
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

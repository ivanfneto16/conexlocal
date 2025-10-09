"use server";

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { doc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { getAuth } from 'firebase/auth';

const profileUpdateSchema = z.object({
  profileId: z.string().min(1),
  userAccountId: z.string().min(1),
  firstName: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  lastName: z.string().min(2, "O sobrenome deve ter pelo menos 2 caracteres."),
  bio: z.string().max(200, "A biografia não pode exceder 200 caracteres.").optional(),
  location: z.string().max(50, "A localização não pode exceder 50 caracteres.").optional(),
  phone: z.string().max(20, "O telefone não pode exceder 20 caracteres.").optional(),
  profilePicture: z.string().optional(),
});


export async function updateUserProfile(prevState: any, formData: FormData) {
  const validatedFields = profileUpdateSchema.safeParse({
    profileId: formData.get('profileId'),
    userAccountId: formData.get('userAccountId'),
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    bio: formData.get('bio'),
    location: formData.get('location'),
    phone: formData.get('phone'),
    profilePicture: formData.get('profilePicture'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Erro: Por favor, corrija os campos e tente novamente.',
    };
  }

  const { profileId, userAccountId, firstName, lastName, bio, location, phone, profilePicture } = validatedFields.data;

  try {
    const { firestore } = initializeFirebase();
    
    // Update userAccount
    const userAccountRef = doc(firestore, 'userAccounts', userAccountId);
    const userAccountData = {
      firstName,
      lastName,
    };
    updateDocumentNonBlocking(userAccountRef, userAccountData);
    
    // Update userProfile
    const userProfileRef = doc(firestore, 'userProfiles', profileId);
    const userProfileData: { bio: string; location: string; phone: string; profilePictureUrl?: string } = {
      bio: bio || '',
      location: location || '',
      phone: phone || '',
    };
    
    if (profilePicture) {
        userProfileData.profilePictureUrl = profilePicture;
    }

    updateDocumentNonBlocking(userProfileRef, userProfileData);

    revalidatePath('/profile');
    return {
      message: 'Perfil atualizado com sucesso!',
      errors: {},
      success: true,
    };

  } catch (error) {
    console.error("Error updating profile:", error);
    return {
      message: 'Ocorreu um erro ao atualizar o perfil. Tente novamente.',
      errors: {},
      success: false,
    }
  }
}

const deleteProfileSchema = z.object({
  userAccountId: z.string().min(1, 'ID do usuário é obrigatório.'),
  profileId: z.string().min(1, 'ID do perfil é obrigatório.'),
});

export async function deleteUserProfile(prevState: any, formData: FormData) {
  const validatedFields = deleteProfileSchema.safeParse({
    userAccountId: formData.get('userAccountId'),
    profileId: formData.get('profileId'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Erro: IDs de usuário e perfil são obrigatórios.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { userAccountId, profileId } = validatedFields.data;

  try {
    const { firestore } = initializeFirebase();
    
    const userAccountRef = doc(firestore, 'userAccounts', userAccountId);
    const userProfileRef = doc(firestore, 'userProfiles', profileId);
    
    // Non-blocking deletions
    deleteDocumentNonBlocking(userAccountRef);
    deleteDocumentNonBlocking(userProfileRef);
    
    // This part runs on the server and needs a separate auth instance.
    // However, for client-side initiated actions, deleting the client user is preferred.
    // The client should handle the final user deletion from auth.

    revalidatePath('/'); // Revalidate home page after deletion
    
    return {
      success: true,
      message: 'Seu perfil foi excluído com sucesso.',
    };
  } catch (error) {
    console.error("Error deleting profile:", error);
    return {
      success: false,
      message: 'Ocorreu um erro ao excluir o perfil. Tente novamente.',
      errors: {},
    };
  }
}

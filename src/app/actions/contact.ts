'use server';

import { supabase } from '@/utils/supabase';

export async function submitContactForm(formData: { name: string; email: string; message: string }) {
  try {
    if (!formData.name || !formData.email || !formData.message) {
      return { success: false, error: 'All fields are required.' };
    }

    const { error } = await supabase
      .from('contacts')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          message: formData.message
        }
      ]);

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, error: 'Failed to send message. Please try again.' };
    }

    return { success: true };
  } catch (err) {
    console.error('Server error:', err);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}

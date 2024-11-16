import supabaseClient from '@/libs/supabaseClient';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useGetRecipient } from './recipient.service';

const uploadVideo = async ({
  recipient,
  duration,
  text,
  path,
  file,
  configs,
}) => {
  await supabaseClient.storage
    .from('wedding-storage')
    .upload(path, file, configs);

  await supabaseClient.from('stories').insert({
    owner: recipient.id,
    url: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/wedding-storage/${path}`,
    text,
    duration,
  });
};

export const useCreateStory = () => {
  const { data: recipient } = useGetRecipient();
  return useMutation({
    mutationFn: async ({ duration, text, path, file, configs }) =>
      uploadVideo({ recipient, duration, text, path, file, configs }),
  });
};

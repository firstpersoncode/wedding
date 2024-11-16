import supabaseClient from '@/libs/supabaseClient';
import { useMutation } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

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

const fetchStories = async () => {
  let { data } = await supabaseClient.from('recipients').select(`
    *,
    stories (*)
  `);

  return data;
};

export const useCreateStory = (recipient) => {
  return useMutation({
    mutationFn: async ({ duration, text, path, file, configs }) =>
      uploadVideo({ recipient, duration, text, path, file, configs }),
  });
};

export const useGetStories = () => {
  return useQuery({
    queryKey: ['stories'],
    queryFn: async () => fetchStories(),
  });
};

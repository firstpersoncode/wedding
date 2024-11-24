import supabaseClient from '@/libs/supabaseClient.browser';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

const uploadStory = async ({ recipient, text, path, file, configs, type }) => {
  if (path) {
    await supabaseClient.storage
      .from('wedding-storage')
      .upload(path, file, configs);
  }

  await supabaseClient.from('stories').insert({
    owner: recipient.id,
    url: path
      ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/wedding-storage/${path}`
      : null,
    text,
    type,
  });
};

const fetchStories = async () => {
  let { data } = await supabaseClient
    .from('stories')
    .select(
      `
    *,
    owner (*)
  `
    )
    .order('created_at', { ascending: false });

  return data;
};

const fetchStory = async (recipient) => {
  let { data } = await supabaseClient
    .from('stories')
    .select(
      `
    *,
    owner (*)
  `
    )
    .eq('owner', recipient.id)
    .order('created_at', { ascending: false });

  return data[0];
};

export const useCreateStory = (recipient) => {
  const queryClient = useQueryClient();

  return useMutation({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stories'] });
      queryClient.invalidateQueries({ queryKey: ['story', recipient.id] });
    },
    mutationFn: async ({ text, path, file, configs, type }) =>
      uploadStory({ recipient, text, path, file, configs, type }),
  });
};

export const useGetStories = () => {
  return useQuery({
    queryKey: ['stories'],
    queryFn: async () => fetchStories(),
  });
};

export const useGetStory = (recipient) => {
  return useQuery({
    queryKey: ['story', recipient?.id],
    queryFn: async () => fetchStory(recipient),
    enabled: !!recipient?.id,
  });
};

import supabaseClient from '@/libs/supabaseClient.browser';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

const fetchRecipient = async (recipient) => {
  if (!recipient) return null;

  let { data } = await supabaseClient
    .from('recipients')
    .select('*')
    .eq('recipient', recipient)
    .maybeSingle();

  if (!data) {
    const newRecipient = await supabaseClient
      .from('recipients')
      .insert({
        recipient,
        visitCount: 1,
      })
      .select('*')
      .single();

    data = newRecipient.data;
  } else {
    await supabaseClient
      .from('recipients')
      .update({
        visitCount: data.visitCount + 1,
      })
      .eq('id', data.id);

    data = { ...data, visitCount: data.visitCount + 1 };
  }

  return data;
};

export const useGetRecipient = () => {
  const [isClient, setIsClient] = useState(false);

  const search = useSearchParams();
  const recipient = search.get('recipient');

  const [currRecipient, setCurrRecipient] = useState(null)

  const _recipient = useMemo(() => {
    if (currRecipient) {
      return decodeURIComponent(currRecipient).toString().replace(/-_/g, ' ');
    }
    return null;
  }, [currRecipient]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (recipient) {
      localStorage.setItem('recipient', recipient);
      setCurrRecipient(recipient)
    } else {
      const savedRecipient = localStorage.getItem('recipient');
      setCurrRecipient(savedRecipient)
    }
  }, [recipient]);

  return useQuery({
    queryKey: ['recipient'],
    queryFn: async () => fetchRecipient(_recipient),
    enabled: isClient && !!_recipient,
  });
};

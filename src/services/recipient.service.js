import supabaseClient from '@/libs/supabaseClient';
import { Box, Divider } from '@mui/material';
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

const fetchRecipients = async () => {
  let { data } = await supabaseClient.from('recipients').select(`
    *,
    stories (*)
  `);

  return data.map((d) => {
    let normalizeData = {
      name: d.recipient,
      stories: [],
    };

    if (d.stories.length)
      normalizeData.stories = d.stories.map((story, index) => {
        let normalize = { index };

        normalize.content = () => {
          return (
            <Box
              sx={{
                width: '100vw',
                height: '100vh',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
              }}
            >
              <Box
                component='video'
                preload='auto'
                autoPlay
                loop
                playsInline
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
              >
                <source
                  src={story.url}
                  type={`video/${story.url.split('.').pop()}`}
                />
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'column',
                  bottom: '100px',
                  left: 0,
                  right: 0,
                }}
              >
                <Box component='p' sx={{ textAlign: 'center' }}>
                  {story.text}
                </Box>
                <Divider
                  sx={{ width: '50px', borderColor: '#fcfcfc', my: 2 }}
                />
                <Box component='p' sx={{ textAlign: 'center' }}>
                  {d.recipient}
                </Box>
              </Box>
            </Box>
          );
        };

        // normalize.type = 'video'

        normalize.duration = story.duration * 1000;

        return normalize;
      });

    return normalizeData;
  });
};

export const useGetRecipient = () => {
  const [isClient, setIsClient] = useState(false);
  const search = useSearchParams();
  const recipient = search.get('recipient');

  const _recipient = useMemo(() => {
    if (recipient) {
      return decodeURIComponent(recipient).toString().replace(/-_/g, ' ');
    }
    return null;
  }, [recipient]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return useQuery({
    queryKey: ['recipient'],
    queryFn: async () => fetchRecipient(_recipient),
    enabled: isClient && !!_recipient,
  });
};

export const useGetRecipients = () => {
  return useQuery({
    queryKey: ['recipients'],
    queryFn: async () => fetchRecipients(),
  });
};

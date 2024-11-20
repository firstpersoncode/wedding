import { useGetRecipient } from '@/services/recipient.service';
import { Redeem, Send } from '@mui/icons-material';
import { Box, Button, CircularProgress, TextField } from '@mui/material';
import axios from 'axios';
import Image from 'next/image';
import { forwardRef, useEffect, useState } from 'react';
import { NumericFormat } from 'react-number-format';

const Numeric = forwardRef(function NumericFormatCustom(props, ref) {
  const { onChange, ...other } = props;

  return (
    <NumericFormat
      {...other}
      getInputRef={ref}
      onValueChange={(values) => {
        onChange({
          target: {
            name: props.name,
            value: values.value,
          },
        });
      }}
      thousandSeparator='.'
      decimalSeparator=','
      valueIsNumericString
      allowNegative={false}
      suffix=',-'
    />
  );
});

export default function GiftSection() {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const { data: recipient } = useGetRecipient();

  const onSend = async () => {
    let errors = {};
    if (!senderName) errors = { name: 'Nama pengirim harus diisi' };
    if (!selectedAmount || isNaN(selectedAmount) || Number(selectedAmount) <= 0)
      errors = { ...errors, amount: 'Jumlah hadiah harus diisi dengan benar' };

    if (Object.keys(errors).length) {
      setErrors(errors);
      return;
    }

    try {
      setIsLoading(true);
      const res = await axios.post('/api/transaction', {
        uid: recipient.id,
        sender: senderName,
        amount: selectedAmount,
        phone: senderPhone,
        email: senderEmail,
      });

      const transaction = res.data.transaction;
      window.location.href = transaction.redirect_url;
      setIsLoading(false);
    } catch (err) {
      alert(err);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (recipient?.recipient) setSenderName(recipient.recipient);
  }, [recipient?.recipient]);

  return (
    <Box
      sx={{
        backgroundColor: '#fcfcfc',
        position: 'relative',
      }}
    >
      <Box
        sx={{
          opacity: isLoading ? 0.5 : 1,
          pointerEvents: isLoading ? 'none' : 'auto',
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 2,
            gap: '12px',
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <Image src='/images/border-1.png' alt='' width={200} height={30} />
            <Box
              className='corinthia'
              sx={{ color: '#000', my: 2, fontSize: '30px' }}
            >
              Wedding Gift
            </Box>
          </Box>
          <Box sx={{ color: '#000', mb: 4, textAlign: 'center' }}>
            Untuk keluarga dan teman-teman yang ingin mengirimkan hadiah, kami
            akan dengan senang hati menerimanya.
          </Box>
          <TextField
            label='Pengirim *'
            fullWidth
            name='sender'
            value={senderName}
            onChange={(e) => {
              setErrors((v) => {
                let currErrs = { ...v };
                delete currErrs.name;
                return currErrs;
              });
              setSenderName(e.target.value);
            }}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            label='Email'
            fullWidth
            name='email'
            type='email'
            value={senderEmail}
            onChange={(e) => {
              setSenderEmail(e.target.value);
            }}
          />
          <TextField
            label='No. Telp'
            fullWidth
            name='phone'
            type='tel'
            value={senderPhone}
            onChange={(e) => {
              setSenderPhone(e.target.value);
            }}
          />

          <Box sx={{ color: '#000', my: 2, textAlign: 'center' }}>
            Pilih Jumlah yang ingin diberikan
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'center',
              alignItems: 'center',
              '& button': {
                textTransform: 'unset',
                width: '48%',
              },
            }}
          >
            <Button
              onClick={() => setSelectedAmount('50000')}
              size='large'
              variant={selectedAmount === '50000' ? 'contained' : 'outlined'}
            >
              Rp. 50.000,-
            </Button>
            <Button
              onClick={() => setSelectedAmount('100000')}
              size='large'
              variant={selectedAmount === '100000' ? 'contained' : 'outlined'}
            >
              Rp. 100.000,-
            </Button>
            <Button
              onClick={() => setSelectedAmount('200000')}
              size='large'
              variant={selectedAmount === '200000' ? 'contained' : 'outlined'}
            >
              Rp. 200.000,-
            </Button>
            <Button
              onClick={() => setSelectedAmount('500000')}
              size='large'
              variant={selectedAmount === '500000' ? 'contained' : 'outlined'}
            >
              Rp. 500.000,-
            </Button>
            <Button
              onClick={() => setSelectedAmount('1000000')}
              size='large'
              variant={selectedAmount === '1000000' ? 'contained' : 'outlined'}
            >
              Rp. 1000.000,-
            </Button>
            <Button
              onClick={() => setSelectedAmount('2000000')}
              size='large'
              variant={selectedAmount === '2000000' ? 'contained' : 'outlined'}
            >
              Rp. 2000.000,-
            </Button>
          </Box>

          <Box sx={{ color: '#000', my: 2, textAlign: 'center' }}>
            Atau masukkan Jumlah yang ingin diberikan
          </Box>

          <TextField
            error={!!errors.amount}
            helperText={errors.amount}
            label='Masukkan Jumlah *'
            fullWidth
            value={selectedAmount}
            // type='number'
            name='amount'
            onChange={(e) => {
              setErrors((v) => {
                let currErrs = { ...v };
                delete currErrs.amount;
                return currErrs;
              });
              setSelectedAmount(e.target.value);
            }}
            slotProps={{
              input: {
                startAdornment:
                  Number(selectedAmount) > 0 ? (
                    <Button
                      size='small'
                      sx={{ textTransform: 'unset', minWidth: 0 }}
                    >
                      Rp.
                    </Button>
                  ) : null,

                inputComponent: Numeric,
              },
            }}
          />
        </Box>

        <Box sx={{ px: 2, pb: 3 }}>
          <Button
            disabled={isLoading}
            size='large'
            variant='contained'
            sx={{ textTransform: 'unset', width: '100%' }}
            startIcon={isLoading ? <CircularProgress size={20} /> : <Redeem />}
            onClick={onSend}
          >
            Kirim Hadiah
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

import supabaseClient from '@/libs/supabaseClient.server';
import { createTransaction } from '@/services/snap.service';

export default async function handler(req, res) {
  if (req.method !== 'POST')
    return res.status(405).json({ error: 'Method not allowed' });

  const userId = req.body.uid;

  const { data: user, error } = await supabaseClient
    .from('recipients')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) return res.status(500).json({ error });

  const name = req.body.sender;
  const amount = req.body.amount;
  const method = req.body.method;
  const phone = req.body.phone;
  const email = req.body.email;

  const { data: order } = await supabaseClient
    .from('orders')
    .insert({
      owner: user.id,
      owner_name: name,
      phone,
      email,
      amount,
      method,
    })
    .select('*')
    .single();

  createTransaction(
    {
      transaction_details: {
        order_id: order.id,
        gross_amount: order.amount,
      },
      customer_details: {
        first_name: order.owner_name,
        phone: order.phone,
      },
    },
    (transaction) => {
      res.status(200).json({ transaction });
    }
  );
}

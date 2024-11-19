import snap from '@/libs/midtransClient.server';

export const createTransaction = async (params, callback) => {
  return snap.createTransaction(params).then((transaction) => {
    callback(transaction);
  });
};

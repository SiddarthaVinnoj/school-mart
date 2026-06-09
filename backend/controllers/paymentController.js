exports.getPaymentMethods = (req, res) => {
  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Pay with card securely',
      color: 'blue',
    },
    {
      id: 'upi',
      name: 'UPI',
      description: 'Pay using your UPI ID',
      color: 'green',
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      description: 'Use your bank account online',
      color: 'purple',
    },
    {
      id: 'wallet',
      name: 'Wallet',
      description: 'Pay with your digital wallet',
      color: 'orange',
    },
  ];

  res.json(paymentMethods);
};
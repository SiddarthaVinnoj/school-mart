import API from './axios';

export const getPaymentMethods = () => API.get('/payment-methods');

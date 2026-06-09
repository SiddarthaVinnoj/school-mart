import API from './axios';

export const getFeatures = () => API.get('/content/features');
export const getTestimonials = () => API.get('/content/testimonials');
export const getFaqs = () => API.get('/content/faqs');

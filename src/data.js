export const destinations = [
  { id: 1, name: 'Mumbai', image: 'https://source.unsplash.com/800x600/?mumbai-gateway-india', price: 2999, rating: 4.8 },
  { id: 2, name: 'Delhi', image: 'https://source.unsplash.com/800x600/?delhi-india-gate', price: 2499, rating: 4.7 },
  { id: 3, name: 'Jaipur', image: 'https://source.unsplash.com/800x600/?jaipur-rajasthan-fort', price: 3499, rating: 4.9 },
  { id: 4, name: 'Goa', image: 'https://source.unsplash.com/800x600/?goa-beach-india', price: 4999, rating: 4.8 },
  { id: 5, name: 'Kerala', image: 'https://source.unsplash.com/800x600/?kerala-backwaters', price: 5499, rating: 4.9 },
  { id: 6, name: 'Varanasi', image: 'https://source.unsplash.com/800x600/?varanasi-ganga-ghats', price: 2199, rating: 4.6 },
  { id: 7, name: 'Agra', image: 'https://source.unsplash.com/800x600/?agra-taj-mahal', price: 1999, rating: 4.9 },
  { id: 8, name: 'Manali', image: 'https://source.unsplash.com/800x600/?manali-himalayas-snow', price: 4599, rating: 4.7 },
  { id: 9, name: 'Mysore', image: 'https://source.unsplash.com/800x600/?mysore-palace', price: 2899, rating: 4.5 },
  { id: 10, name: 'Andaman', image: 'https://source.unsplash.com/800x600/?andaman-islands-beach', price: 8999, rating: 4.9 }
];

export const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur'
];

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

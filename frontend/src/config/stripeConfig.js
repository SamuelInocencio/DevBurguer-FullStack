import { loadStripe } from '@stripe/stripe-js';

// Chave pública do Stripe. Define VITE_STRIPE_PUBLISHABLE_KEY para alternar
// entre a conta de teste (pk_test_...) e a real (pk_live_...) sem tocar no código.
const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

if (!publishableKey) {
  console.warn(
    'VITE_STRIPE_PUBLISHABLE_KEY não definida — o checkout não vai funcionar.',
  );
}

const stripePromise = loadStripe(publishableKey);

export default stripePromise;

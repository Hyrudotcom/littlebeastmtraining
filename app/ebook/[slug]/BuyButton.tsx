'use client';

import { Button } from '@/components/ui/button';

interface BuyButtonProps {
  slug: string;
}

export default function BuyButton({ slug }: BuyButtonProps) {
  const handleBuyNow = async () => {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slug }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error('No checkout URL returned');
      }
    } catch (error) {
      console.error('Checkout error:', error);
    }
  };

  return (
    <Button
      onClick={handleBuyNow}
      className="h-14 w-full rounded-full px-12 text-sm font-semibold uppercase tracking-[0.12em] shadow-[0_10px_40px_-10px_rgba(255,107,53,0.8)] md:w-auto"
      size="lg"
    >
      Buy Now
    </Button>
  );
}

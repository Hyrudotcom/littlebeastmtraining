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
      className="h-16 w-full px-12 text-sm font-semibold uppercase tracking-[0.14em] text-black hover:bg-foreground md:w-auto"
      size="lg"
    >
      Buy Now
    </Button>
  );
}

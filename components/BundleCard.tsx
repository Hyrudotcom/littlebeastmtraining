'use client';

import { Button } from '@/components/ui/button';

export default function BundleCard() {
  const handleBuyBundle = async () => {
    try {
      const response = await fetch('/api/checkout/bundle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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
    <div className="grain relative overflow-hidden rounded-[2rem] border border-primary/40 bg-gradient-to-r from-primary/20 via-[#120904] to-[#0e0e0e] p-8 md:p-10">
      <div className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-primary/25 blur-3xl" />
      <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <span className="rounded-full bg-primary px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-black">
            Best value
          </span>
          <h3 className="font-display mt-5 text-4xl md:text-5xl">The complete LBM bundle</h3>
          <p className="mt-3 max-w-xl text-muted-foreground">
            The LBM Blueprint, Elite Weighted Dips, Handstand Press and LBM Nutrition. All 4 e-books.
          </p>
        </div>
        <div className="flex w-full flex-col items-start gap-4 md:w-auto md:items-end">
          <div className="flex items-baseline gap-3">
            <span className="text-xl text-muted-foreground line-through">$86</span>
            <span className="font-display text-6xl text-primary">$55</span>
          </div>
          <Button
            onClick={handleBuyBundle}
            className="h-14 w-full rounded-full px-10 text-sm font-semibold uppercase tracking-[0.12em] md:w-auto"
            size="lg"
          >
            Get the bundle · save $31
          </Button>
        </div>
      </div>
    </div>
  );
}

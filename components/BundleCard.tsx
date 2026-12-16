'use client';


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
    <div className="grid border border-white/15 md:grid-cols-12">
      <div className="p-6 md:col-span-8 md:p-10">
        <p className="folio">
          <b>Bundle</b> All 4 e-books
        </p>
        <h3 className="font-display mt-6 text-3xl md:text-4xl">The complete LBM bundle</h3>
        <p className="mt-4 max-w-xl text-muted-foreground">
          The LBM Blueprint, Elite Weighted Dips, Handstand Press Program and LBM Nutrition.
        </p>
      </div>
      <div className="flex flex-col justify-between gap-6 border-t border-white/15 bg-card p-6 md:col-span-4 md:border-l md:border-t-0 md:p-10">
        <div>
          <p className="text-sm text-muted-foreground line-through">$86</p>
          <p className="font-display tabular text-5xl text-primary">$55</p>
          <p className="mt-1 text-sm text-muted-foreground">You save $31</p>
        </div>
        <button
          type="button"
          onClick={handleBuyBundle}
          className="flex h-14 w-full items-center justify-center bg-primary text-sm font-semibold text-black transition-colors hover:bg-foreground"
        >
          Get the bundle
        </button>
      </div>
    </div>
  );
}

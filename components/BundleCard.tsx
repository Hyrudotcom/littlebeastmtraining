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
    <div className="grid border border-primary md:grid-cols-12">
      <div className="p-6 md:col-span-8 md:p-10">
        <p className="folio">
          <b>Bundle</b> All 4 e-books
        </p>
        <h3 className="font-display mt-6 text-5xl md:text-6xl">The complete LBM bundle</h3>
        <p className="mt-4 max-w-xl text-muted-foreground">
          The LBM Blueprint, Elite Weighted Dips, Handstand Press Program and LBM Nutrition.
        </p>
      </div>
      <div className="flex flex-col justify-between gap-6 border-t border-primary bg-primary p-6 text-black md:col-span-4 md:border-l md:border-t-0 md:p-10">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] line-through opacity-60">$86</p>
          <p className="font-display tabular text-8xl">$55</p>
          <p className="mt-1 text-sm font-medium">You save $31</p>
        </div>
        <button
          type="button"
          onClick={handleBuyBundle}
          className="flex h-14 w-full items-center justify-center bg-black text-sm font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-foreground hover:text-black"
        >
          Get the bundle
        </button>
      </div>
    </div>
  );
}

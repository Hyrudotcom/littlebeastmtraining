'use client';

import Image from 'next/image';
import Link from 'next/link';

interface EbookCardProps {
  id: string;
  title: string;
  price: number;
  coverImage: string;
  slug: string;
}

export default function EbookCard({
  title,
  price,
  coverImage,
  slug,
}: EbookCardProps) {
  const formattedPrice = (price / 100).toFixed(2);

  const handleBuyNow = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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
    <Link
      href={`/ebook/${slug}`}
      className="group flex flex-col border border-white/15 bg-background transition-colors duration-200 hover:border-primary"
    >
      <div className="relative aspect-[3/4] overflow-hidden border-b border-white/15 bg-black">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-3.5 sm:gap-5 sm:p-4 md:p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug sm:text-base md:text-lg">{title}</h3>
          <span className="font-display tabular text-2xl text-primary">${formattedPrice.replace('.00', '')}</span>
        </div>
        <button
          type="button"
          onClick={handleBuyNow}
          className="mt-auto flex h-11 w-full items-center justify-center border border-white/25 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-primary hover:bg-primary hover:text-black"
        >
          Buy now
        </button>
      </div>
    </Link>
  );
}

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
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0e0e0e] transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_30px_60px_-30px_rgba(255,107,53,0.5)]"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-black">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute bottom-4 left-4 rounded-full bg-black/70 px-3 py-1 text-sm font-semibold text-foreground backdrop-blur">
          ${formattedPrice}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4 md:p-5">
        <h3 className="line-clamp-2 font-semibold leading-snug transition-colors group-hover:text-primary md:text-lg">
          {title}
        </h3>
        <button
          type="button"
          onClick={handleBuyNow}
          className="mt-auto h-11 w-full rounded-full border border-white/15 text-xs font-semibold uppercase tracking-[0.12em] transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          Buy now
        </button>
      </div>
    </Link>
  );
}

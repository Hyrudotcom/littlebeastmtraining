import Link from 'next/link';
import JoinButton from '@/components/JoinButton';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-40 md:px-8">
      <p className="font-display tabular text-[9rem] text-outline-accent md:text-[14rem]">404</p>
      <h1 className="font-display text-4xl md:text-5xl">Missed the rep.</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-11 items-center border border-white/25 px-6 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-white/5"
        >
          Back to home
        </Link>
        <JoinButton />
      </div>
    </div>
  );
}

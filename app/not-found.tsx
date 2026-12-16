import Link from 'next/link';
import JoinButton from '@/components/JoinButton';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-40 text-center">
      <p className="font-display text-[9rem] text-primary md:text-[12rem]">404</p>
      <h1 className="font-display text-4xl md:text-5xl">Missed the rep.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-white/5"
        >
          Back to home
        </Link>
        <JoinButton />
      </div>
    </div>
  );
}

import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

const ORANGE = '#FF4F00';
const BG = '#0A0A0A';
const FG = '#F4F4F3';
const MUTED = '#8C8C8C';

interface OgOptions {
  /** Small folio label at the top, e.g. "Membership". */
  eyebrow: string;
  /** Headline. Wrap the words to highlight in [brackets], e.g. "Build a [bulletproof] body." */
  title: string;
  /** Line under the headline. */
  subtitle?: string;
  /**
   * Show the grayscale portrait on the right. The photo makes the PNG ~470 KB,
   * too heavy for WhatsApp previews, so the home and About cards are committed
   * as JPEG snapshots (app/opengraph-image.jpg, app/about/opengraph-image.jpg)
   * rendered with this option and saved at quality 84.
   */
  portrait?: boolean;
}

const asset = (file: string) => readFile(join(process.cwd(), 'assets', file));
const dataUrl = (buf: Buffer, mime: string) => `data:${mime};base64,${buf.toString('base64')}`;

/** Renders a 1200x630 share card in the site's bold dark style. */
export async function renderOg({ eyebrow, title, subtitle, portrait = false }: OgOptions) {
  const [anton, geist, figure, photo] = await Promise.all([
    asset('fonts/Anton-Regular.ttf'),
    asset('fonts/Geist-SemiBold.ttf'),
    asset('og-figure.png'),
    portrait ? asset('og-portrait.jpg') : Promise.resolve(null),
  ]);

  // Split into words, remembering which ones sit inside [brackets].
  let hotOpen = false;
  const words = title.split(/\s+/).map((raw) => {
    const startsHot = raw.startsWith('[');
    const endsHot = raw.includes(']');
    const hot = hotOpen || startsHot;
    hotOpen = (hotOpen || startsHot) && !endsHot;
    return { text: raw.replace(/[[\]]/g, ''), hot };
  });
  const len = title.replace(/[[\]]/g, '').length;
  const fontSize = portrait ? (len > 34 ? 76 : len > 22 ? 92 : 108) : len > 48 ? 88 : len > 30 ? 108 : 136;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: BG, color: FG, fontFamily: 'Geist', position: 'relative' }}>
        {/* 12-column hairline grid, like the site */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', padding: '0 60px' }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={{ flex: 1, height: '100%', borderLeft: '1px solid rgba(255,255,255,0.06)', borderRight: i === 11 ? '1px solid rgba(255,255,255,0.06)' : 'none' }} />
          ))}
        </div>

        {photo && (
          <div style={{ position: 'absolute', right: 0, top: 0, width: 630, height: 630, display: 'flex' }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={dataUrl(photo, 'image/jpeg')} width={630} height={630} style={{ objectFit: 'cover', opacity: 0.85 }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', backgroundImage: `linear-gradient(90deg, ${BG} 0%, rgba(10,10,10,0.6) 35%, rgba(10,10,10,0) 70%)` }} />
          </div>
        )}

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: '56px 72px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={dataUrl(figure, 'image/png')} width={110} height={40} />
            <div style={{ display: 'flex', fontFamily: 'Anton', fontSize: 40, lineHeight: 1 }}>
              LBM<span style={{ color: ORANGE, marginLeft: 12 }}>TRAINING</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: portrait ? 720 : 1056 }}>
            <div style={{ display: 'flex', fontSize: 22, letterSpacing: 5, textTransform: 'uppercase', color: MUTED }}>
              <span style={{ color: ORANGE, marginRight: 18 }}>LBM</span>
              {eyebrow}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', fontFamily: 'Anton', fontSize, lineHeight: 0.95, textTransform: 'uppercase', marginTop: 22 }}>
              {words.map((w, i) => (
                <span key={i} style={{ color: w.hot ? ORANGE : FG, marginRight: Math.round(fontSize * 0.22) }}>
                  {w.text}
                </span>
              ))}
            </div>
            {subtitle && (
              <div style={{ display: 'flex', fontSize: 28, color: '#BDBDBD', marginTop: 26, lineHeight: 1.35, maxWidth: portrait ? 640 : 900 }}>{subtitle}</div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', background: ORANGE, color: BG, fontSize: 22, letterSpacing: 4, textTransform: 'uppercase', padding: '16px 26px' }}>
              Join the community on Skool
            </div>
            {!portrait && <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, color: MUTED, textTransform: 'uppercase' }}>littlebeastm.com</div>}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Anton', data: anton, weight: 400, style: 'normal' },
        { name: 'Geist', data: geist, weight: 600, style: 'normal' },
      ],
    }
  );
}

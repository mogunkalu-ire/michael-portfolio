/* eslint-disable @next/next/no-img-element -- static export serves images unoptimised */

// Wraps a screenshot in minimal browser chrome so every project image looks consistent.
export default function BrowserFrame({ src, alt, url, priority }: { src: string; alt: string; url?: string; priority?: boolean }) {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : undefined;
  return (
    <div className="browser-frame">
      <div className="browser-bar" aria-hidden="true">
        <span /><span /><span />
        {host && <em>{host}</em>}
      </div>
      <img src={src} alt={alt} width={1440} height={900} loading={priority ? 'eager' : 'lazy'} />
    </div>
  );
}

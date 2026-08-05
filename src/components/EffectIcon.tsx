import React from 'react';

import spriteMap from '@/../public/icons/effects-sprite.json';

// The sprite sheet is an 8-column grid of 64×64px source icons.
const SPRITE_COLS = 8;
const SOURCE_SIZE = 64;

interface Props {
  /** Sprite key — the icon filename stem, e.g. 'RSPO', 'PARA'. */
  icon: string;
  /** Rendered size in px. Source icons are 64×64 and scale proportionally. */
  size: 20 | 24;
  alt: string;
  className?: string;
}

/**
 * Renders a single effect icon from the combined sprite sheet
 * (public/icons/effects-sprite.png) using CSS background-position.
 *
 * Using a sprite avoids 46 individual /_next/image requests and serves the
 * single PNG directly as a static file with no image-optimization pipeline.
 */
export default function EffectIcon({ icon, size, alt, className }: Props) {
  const entry = spriteMap[icon as keyof typeof spriteMap];

  if (!entry) {
    // Fallback: transparent placeholder so layout doesn't break.
    return <span style={{ display: 'inline-block', width: size, height: size }} aria-hidden />;
  }

  // Scale the background so the sprite renders at `size` px per cell.
  // Source sprite is SPRITE_COLS * SOURCE_SIZE wide; at `size` px per cell it
  // should be SPRITE_COLS * size wide.
  const scale = size / SOURCE_SIZE;
  const bgWidth = SPRITE_COLS * SOURCE_SIZE * scale;   // e.g. 8*64*(20/64) = 160
  const bgHeight = Math.ceil(46 / SPRITE_COLS) * SOURCE_SIZE * scale; // 6 rows

  const bgX = -(entry.x * scale);
  const bgY = -(entry.y * scale);

  return (
    <span
      role="img"
      aria-label={alt}
      className={className}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        flexShrink: 0,
        backgroundImage: "url('/icons/effects-sprite.png')",
        backgroundRepeat: 'no-repeat',
        backgroundSize: `${bgWidth}px ${bgHeight}px`,
        backgroundPosition: `${bgX}px ${bgY}px`,
      }}
    />
  );
}

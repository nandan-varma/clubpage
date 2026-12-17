import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

type VNode = { type: string; props: Record<string, unknown> };

function h(type: string, props: Record<string, unknown>, ...children: unknown[]): VNode {
  return {
    type,
    props: {
      ...props,
      children: children.length === 1 ? children[0] : children,
    },
  };
}

let fontsCache: Array<{ name: string; data: Buffer; weight: 400 | 500 | 700; style: 'normal' }> | null = null;

let avatarCache: string | null = null;
function loadAvatarDataUri() {
  if (avatarCache) return avatarCache;
  const file = path.join(process.cwd(), 'public/images/metarics-avatar.png');
  avatarCache = `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`;
  return avatarCache;
}

function loadFonts() {
  if (fontsCache) return fontsCache;
  const base = path.join(process.cwd(), 'node_modules/@fontsource');
  const read = (file: string) => fs.readFileSync(path.join(base, file));
  fontsCache = [
    { name: 'Space Grotesk', data: read('space-grotesk/files/space-grotesk-latin-700-normal.woff'), weight: 700, style: 'normal' },
    { name: 'DM Sans', data: read('dm-sans/files/dm-sans-latin-400-normal.woff'), weight: 400, style: 'normal' },
    { name: 'DM Sans', data: read('dm-sans/files/dm-sans-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'JetBrains Mono', data: read('jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff'), weight: 500, style: 'normal' },
  ];
  return fontsCache;
}

export async function renderOg({
  title,
  eyebrow,
  subtitle,
}: {
  title: string;
  eyebrow: string;
  subtitle?: string;
}) {
  const fontSize = title.length > 58 ? 54 : title.length > 38 ? 62 : 74;

  const tree = h(
    'div',
    {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: 'linear-gradient(135deg, #050914 0%, #0a1730 55%, #10233f 100%)',
        color: '#f2f6ff',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'DM Sans',
      },
    },
    h('div', {
      style: {
        position: 'absolute',
        width: '620px',
        height: '620px',
        borderRadius: '9999px',
        border: '1px solid rgba(96, 165, 250, 0.22)',
        right: '-180px',
        top: '-220px',
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        width: '440px',
        height: '440px',
        borderRadius: '9999px',
        border: '1px solid rgba(251, 146, 60, 0.24)',
        right: '-60px',
        top: '-110px',
      },
    }),
    h('div', {
      style: {
        position: 'absolute',
        width: '300px',
        height: '300px',
        borderRadius: '9999px',
        background: 'radial-gradient(circle, rgba(37, 99, 235, 0.35), rgba(37, 99, 235, 0) 70%)',
        left: '-80px',
        bottom: '-120px',
      },
    }),
    h(
      'div',
      { style: { display: 'flex', alignItems: 'center', gap: '18px', position: 'relative' } },
      h('img', {
        src: loadAvatarDataUri(),
        width: 64,
        height: 64,
        style: { width: '64px', height: '64px', borderRadius: '18px' },
      }),
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
        h('div', { style: { fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '26px', letterSpacing: '-0.02em' } }, 'Metarics'),
        h('div', { style: { fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: '15px', letterSpacing: '0.12em', color: '#9aa8c4' } }, 'DATA SCIENCE CLUB · BVRIT NARSAPUR')
      )
    ),
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', maxWidth: '1000px' } },
      h('div', { style: { fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: '18px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fb923c' } }, eyebrow),
      h(
        'div',
        {
          style: {
            fontFamily: 'Space Grotesk',
            fontWeight: 700,
            fontSize: fontSize + 'px',
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            color: '#f2f6ff',
          },
        },
        title
      ),
      subtitle
        ? h('div', { style: { fontSize: '24px', lineHeight: 1.4, color: '#b7c3db', maxWidth: '900px' } }, subtitle)
        : null
    ),
    h(
      'div',
      { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', borderTop: '1px solid rgba(148, 163, 184, 0.25)', paddingTop: '22px' } },
      h('div', { style: { fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: '16px', letterSpacing: '0.04em', color: '#9aa8c4' } }, 'metarics.nandanvarma.com'),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: '16px', color: '#9aa8c4' } }, '2021 — 2024')
    )
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: loadFonts(),
  });
  return sharp(Buffer.from(svg)).png().toBuffer();
}

import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderOg } from '@/lib/og';

interface OgProps {
  title: string;
  eyebrow: string;
  subtitle?: string;
}

export const getStaticPaths = (async () => {
  const events = await getCollection('events');
  const posts = await getCollection('posts');

  const staticPages: Array<{ slug: string } & OgProps> = [
    { slug: 'home', title: 'Where data meets builders.', eyebrow: 'Metarics · Data Science Club', subtitle: 'BVRIT Narsapur · CSE (Data Science) · 2021—2024' },
    { slug: 'about', title: 'About Metarics', eyebrow: 'The club', subtitle: 'Data Science Club · BVRIT Narsapur · 2021—2024' },
    { slug: 'timeline', title: '2021 → 2024', eyebrow: 'Timeline', subtitle: 'Four years of building Metarics at BVRIT Narsapur.' },
    { slug: 'events', title: 'Events & Hackathons', eyebrow: 'Events & hackathons', subtitle: 'Promethean 2K22, the NetClan hackathon, the club inauguration and Smart India Hackathon.' },
    { slug: 'blog', title: 'Notes & Updates', eyebrow: 'Writing', subtitle: 'Guides, updates and notes from the Metarics community.' },
    { slug: '404', title: 'Page not found', eyebrow: '404', subtitle: 'This page drifted out of the dataset.' },
  ];

  return [
    ...staticPages.map(({ slug, ...props }) => ({ params: { slug }, props })),
    ...events.map((event) => ({
      params: { slug: `events-${event.id}` },
      props: { title: event.data.title, eyebrow: `Event · ${event.data.year}`, subtitle: event.data.summary },
    })),
    ...posts.map((post) => ({
      params: { slug: `blog-${post.id}` },
      props: { title: post.data.title, eyebrow: `Note · ${post.data.tags[0] ?? 'Writing'}`, subtitle: post.data.description },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, eyebrow, subtitle } = props as OgProps;
  const png = await renderOg({ title, eyebrow, subtitle });
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

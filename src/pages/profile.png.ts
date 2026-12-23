import type { APIRoute } from 'astro';
import sharp from 'sharp';

// The profile photo as a PNG at a fixed address, /profile.png. It is 540px, twice the 270px shown on the home page.
export const GET: APIRoute = async () => {
  const png = await sharp('src/data/profile.webp').resize(540, 540).png({ palette: true, quality: 95, effort: 10 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png' } });
};

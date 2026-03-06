import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './types.ts';
import { profileRoutes } from './routes/profile.ts';
import { experienceRoutes } from './routes/experiences.ts';
import { educationRoutes } from './routes/education.ts';
import { skillsRoutes } from './routes/skills.ts';
import { publicationRoutes } from './routes/publications.ts';
import { projectRoutes } from './routes/projects.ts';
import { mediaRoutes } from './routes/media.ts';
import { achievementRoutes } from './routes/achievements.ts';
import { certificationRoutes } from './routes/certifications.ts';
import { uploadRoutes } from './routes/upload.ts';
import { assetRoutes } from './routes/assets.ts';
import { imageRoutes } from './routes/images.ts';

const app = new Hono<{ Bindings: Env }>();

app.use('*', cors({
  origin: (origin) => {
    if (!origin) return 'https://nileshverma.com';
    if (origin.startsWith('http://localhost:')) return origin;
    if (origin === 'https://nileshverma.com' || origin === 'https://www.nileshverma.com') return origin;
    return null as unknown as string;
  },
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.route('/api/profile', profileRoutes);
app.route('/api/experiences', experienceRoutes);
app.route('/api/education', educationRoutes);
app.route('/api/skills', skillsRoutes);
app.route('/api/publications', publicationRoutes);
app.route('/api/projects', projectRoutes);
app.route('/api/media', mediaRoutes);
app.route('/api/achievements', achievementRoutes);
app.route('/api/certifications', certificationRoutes);
app.route('/api/upload', uploadRoutes);
app.route('/api/assets', assetRoutes);
app.route('/api/images', imageRoutes);

app.get('/api/health', (c) => c.json({ status: 'ok' }));

export default app;

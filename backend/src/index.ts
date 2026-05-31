import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './types.ts';
import { authRoutes, verifyToken } from './routes/auth.ts';
import { profileRoutes } from './routes/profile.ts';
import { experienceRoutes } from './routes/experiences.ts';
import { educationRoutes } from './routes/education.ts';
import { skillsRoutes } from './routes/skills.ts';
import { publicationRoutes } from './routes/publications.ts';
import { projectRoutes } from './routes/projects.ts';
import { mediaRoutes } from './routes/media.ts';
import { achievementRoutes } from './routes/achievements.ts';
import { certificationRoutes } from './routes/certifications.ts';
import { researchVisitRoutes } from './routes/research_visits.ts';
import { academicServiceRoutes } from './routes/academic_service.ts';
import { uploadRoutes } from './routes/upload.ts';
import { assetRoutes } from './routes/assets.ts';
import { imageRoutes } from './routes/images.ts';
import { blogRoutes } from './routes/blog.ts';

const app = new Hono<{ Bindings: Env }>();

// Global error handler
app.onError((err, c) => {
  console.error(`[ERROR] ${c.req.method} ${c.req.path}:`, err.message, err.stack);
  return c.json({ error: 'Internal server error' }, 500);
});

// Request logging
app.use('*', async (c, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  console.log(`${c.req.method} ${c.req.path} ${c.res.status} ${ms}ms`);
});

app.use('*', cors({
  origin: (origin) => {
    if (!origin) return 'https://nileshverma.com';
    if (origin.startsWith('http://localhost:')) return origin;
    if (origin === 'https://nileshverma.com' || origin === 'https://www.nileshverma.com') return origin;
    return null as unknown as string;
  },
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Auth routes (public)
app.route('/api/auth', authRoutes);

// Protect all write operations (POST, PUT, DELETE) except auth and assets
app.use('/api/*', async (c, next) => {
  const method = c.req.method;
  const path = c.req.path;

  // Allow all GET requests (public reads)
  if (method === 'GET') return next();

  // Allow auth routes and asset uploads have their own check
  if (path.startsWith('/api/auth')) return next();

  // All other write operations require auth
  const auth = c.req.header('Authorization');
  if (!auth?.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  const valid = await verifyToken(c.env.ADMIN_SECRET, auth.slice(7));
  if (!valid) {
    return c.json({ error: 'Invalid or expired token' }, 401);
  }

  return next();
});

app.route('/api/profile', profileRoutes);
app.route('/api/experiences', experienceRoutes);
app.route('/api/education', educationRoutes);
app.route('/api/skills', skillsRoutes);
app.route('/api/publications', publicationRoutes);
app.route('/api/projects', projectRoutes);
app.route('/api/media', mediaRoutes);
app.route('/api/achievements', achievementRoutes);
app.route('/api/certifications', certificationRoutes);
app.route('/api/research-visits', researchVisitRoutes);
app.route('/api/academic-service', academicServiceRoutes);
app.route('/api/upload', uploadRoutes);
app.route('/api/assets', assetRoutes);
app.route('/api/images', imageRoutes);
app.route('/api/blog', blogRoutes);

app.get('/api/health', (c) => c.json({ status: 'ok' }));

export default app;

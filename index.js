import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import postsRoutes from './routes/posts.routes.js';

const app = express();
const PORT = process.env.PORT ?? 5000;

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.locals.supabase = supabase;

app.get('/ping', (req, res) => {
  res.json({ ok: true, message: 'pong' });
});

app.use('/posts', postsRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: err.message ?? 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
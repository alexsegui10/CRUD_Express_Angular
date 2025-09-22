import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import './config/db.js';
import router from './routes/index.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use(router);

export default app;

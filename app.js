import express from 'express';
import bodyParser from 'body-parser';
import models from './models/index.js';
import authMiddleware from './middleware/authMiddleware.js';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import loginRouter from './routes/login.js';
import restaurantsRouter from './routes/restaurants.js';
import ordersRouter from './routes/orders.js';
import profileRouter from './routes/profile.js';
import refreshRouter from './routes/refresh.js';

const { sequelize } = models;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());

app.use('/', express.static(path.join(__dirname, 'public')));

app.use(bodyParser.json());

app.use('/login', loginRouter);
app.use('/restaurants', restaurantsRouter);
app.use('/orders', authMiddleware, ordersRouter);
app.use('/profile', authMiddleware, profileRouter);
app.use('/refresh', refreshRouter);

sequelize.sync().then(() => {
  app.listen(3000);
});
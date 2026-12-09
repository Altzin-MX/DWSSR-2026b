import createError from 'http-errors';
import express from 'express';
import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import hbs from 'hbs';

import { registerViteHelper } from './lib/vite.js';
import addRoutes from './routes/index.js';
import logger from './lib/winston.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

logger.info('Creando backend');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

registerViteHelper(hbs);

app.use(morgan('dev', {
  stream: {
    write: (message) => logger.info(message.trim()),
  },
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')));
}

app.use(express.static(path.join(__dirname, '..', 'public')));

logger.info('Registrando rutas');

addRoutes(app);

app.use((req, res, next) => {
  next(createError(404));
});

app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

export default app;

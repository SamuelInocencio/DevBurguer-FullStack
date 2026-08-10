import cors from 'cors';
import express from 'express';
import fileRouteConfig from './config/fileRoutes.cjs';
import routes from './routes.js';

const app = express();

// Sem CORS_ORIGIN definido, libera qualquer origem (comportamento de dev).
// Em produção, definir a lista de domínios separados por vírgula.
const allowedOrigins = process.env.CORS_ORIGIN?.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors(allowedOrigins?.length ? { origin: allowedOrigins } : undefined));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/product-file', fileRouteConfig);
app.use('/category-file', fileRouteConfig);

app.use(routes);

export default app;

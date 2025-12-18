import express, { Express } from 'express';
import onError from './middlewares/ErrorMiddleware';
import { httpLogger } from './logger';
import swaggerUi from 'swagger-ui-express';
import routerV1 from './router/v1/Router';
import routerV2 from './router/v2/Router';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { swaggerOptions, v1Spec, v2Spec } from './config/swagger/SwaggerConfig';
import cors from 'cors';

dayjs.extend(utc);

const app: Express = express();

// TODO: configure cors properly
app.use(cors());
app.use(httpLogger);

app.use(express.json());

app.get('/api/v1/story-service/swagger/swagger.json', (req, res) => {
  res.json(v1Spec);
});

app.get('/api/v2/story-service/swagger/swagger.json', (req, res) => {
  res.json(v2Spec);
});

app.use(
  '/api/v1/story-service/docs',
  swaggerUi.serve,
  swaggerUi.setup(null, swaggerOptions)
);

app.use(`/api/v1/story-service`, routerV1);
app.use(`/api/v2/story-service`, routerV2);

app.use(onError);

export default app;

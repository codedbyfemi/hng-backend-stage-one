import express from 'express';
import stringRoutes from './routes/stringRoutes';
import { notFoundHandler, errorHandler } from './middleware/errorHandler';

const app = express();

app.use(express.json());

app.use('/', stringRoutes);

app.use(notFoundHandler);
app.use(errorHandler);


export default app;
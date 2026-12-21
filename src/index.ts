import express, {Request, Response, NextFunction} from 'express';
import { requestLogger } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/error.middleware';
import { AppError } from './types/item.types';

const app = express();
const PORT = process.env.PORT || 3000;

// Static File
app.use('/files', express.static('public'));


// MIDDLEWARE
app.use(requestLogger);


app.get('/api', (req: Request, res: Response, next: NextFunction) => {
    console.log('1');
    // res.send('1');
    next();
});

app.get('/api', (req: Request, res: Response) => {
    res.send('2');
});

app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to LAB3 API.');
});

// 404 Route fallback
app.use((req:Request, _res: Response, next: NextFunction) => {
    next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
});

app.use(globalErrorHandler);


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
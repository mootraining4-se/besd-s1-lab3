import express, {Request, Response, NextFunction} from 'express';
import { requestLogger } from './middlewares/logger.middleware';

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


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
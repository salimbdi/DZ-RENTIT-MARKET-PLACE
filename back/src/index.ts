import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

// Parse JSON requests
app.use(express.json());

// Test route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

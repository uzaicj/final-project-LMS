
import app from './app.js';
import connectDatabase from './config/database.js';

const PORT = process.env.PORT || 3001;

// Configuración para despliegues detrás de un proxy.
app.set('trust proxy', 1);

async function startServer(): Promise<void> {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
}

startServer();

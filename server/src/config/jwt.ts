
function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;

  if (secret) {
    return secret;
  }

  if (process.env.NODE_ENV !== 'production') {
    return 'english-lms-local-development-secret-only';
  }

  throw new Error(
    'JWT_SECRET debe estar definida en el entorno de producción.',
  );
}

const JWT_SECRET: string = getJwtSecret();

export default JWT_SECRET;

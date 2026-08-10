const secret = process.env.JWT_SECRET;

if (!secret && process.env.NODE_ENV === 'production') {
  throw new Error(
    'JWT_SECRET não definido. Defina a variável de ambiente antes de subir em produção.',
  );
}

export default {
  // O fallback só serve para desenvolvimento local: este valor já esteve
  // versionado no repositório, então não pode ser usado em produção.
  secret: secret || 'dev-only-insecure-secret',
  expiresIn: process.env.JWT_EXPIRES_IN || '7d',
};

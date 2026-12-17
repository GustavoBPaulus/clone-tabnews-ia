import { Client } from "pg";

function obterConfiguracao() {
  // Em produção/preview (ex.: Neon na Vercel) usamos a URL completa do banco,
  // que exige conexão criptografada. Localmente, as credenciais separadas.
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ssl: process.env.POSTGRES_SSL === "true",
  };
}

export async function consultar(consulta) {
  const cliente = new Client(obterConfiguracao());

  await cliente.connect();

  try {
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}

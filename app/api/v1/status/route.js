import { consultar } from "@/infra/banco-de-dados";

// Sem isto o Next geraria a resposta uma única vez, no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultadoDaVersao = await consultar("SHOW server_version;");
  const resultadoDoMaximoDeConexoes = await consultar("SHOW max_connections;");
  // current_database() funciona tanto com DATABASE_URL quanto com POSTGRES_DB.
  const resultadoDasConexoesAbertas = await consultar(
    "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = current_database();",
  );

  return Response.json({
    updated_at: atualizadoEm,
    dependencies: {
      database: {
        version: resultadoDaVersao.rows[0].server_version,
        max_connections: Number(
          resultadoDoMaximoDeConexoes.rows[0].max_connections,
        ),
        opened_connections: resultadoDasConexoesAbertas.rows[0].total,
      },
    },
  });
}

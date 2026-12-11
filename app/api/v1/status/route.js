import { consultar } from "@/infra/banco-de-dados";

// Sem isto o Next geraria a resposta uma única vez, no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultadoDaVersao = await consultar("SHOW server_version;");
  const resultadoDoMaximoDeConexoes = await consultar("SHOW max_connections;");
  const resultadoDasConexoesAbertas = await consultar({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: atualizadoEm,
    dependencies: {
      database: {
        // Versão errada de propósito, para testar o CI.
        version: resultadoDaVersao.rows[0].server_version.replace("19", "18"),
        max_connections: Number(
          resultadoDoMaximoDeConexoes.rows[0].max_connections,
        ),
        opened_connections: resultadoDasConexoesAbertas.rows[0].total,
      },
    },
  });
}

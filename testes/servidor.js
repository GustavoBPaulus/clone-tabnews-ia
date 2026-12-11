import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const PORTA = Number(process.env.PORTA_DOS_TESTES ?? 3100);
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_MAXIMO_DE_ESPERA_MS = 30_000;

async function esperarServidorFicarPronto(servidor) {
  const limite = Date.now() + TEMPO_MAXIMO_DE_ESPERA_MS;

  while (Date.now() < limite) {
    if (servidor.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${servidor.exitCode}). Você rodou o build?`,
      );
    }

    try {
      await fetch(URL_BASE, { signal: AbortSignal.timeout(2000) });
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(
    `O servidor não respondeu em ${URL_BASE} após ${TEMPO_MAXIMO_DE_ESPERA_MS / 1000}s.`,
  );
}

function desligarServidor(servidor) {
  if (servidor.exitCode !== null) return Promise.resolve();

  return new Promise((resolver) => {
    servidor.once("exit", resolver);
    servidor.kill("SIGTERM");
  });
}

export default async function configurarServidor({ provide }) {
  // O `next start` roda em modo de produção e não lê o .env.development,
  // então as credenciais do banco local são carregadas aqui e herdadas pelo
  // processo do servidor.
  process.loadEnvFile(".env.development");

  // Executa o binário do Next diretamente com o Node (sem npx), para que o
  // processo que recebe o sinal de desligamento seja o próprio servidor.
  const servidor = spawn(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "start", "--port", String(PORTA)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await esperarServidorFicarPronto(servidor);
  } catch (erro) {
    await desligarServidor(servidor);
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return () => desligarServidor(servidor);
}

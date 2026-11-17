import Confete from "./componentes/Confete";

export const dynamic = "force-dynamic";

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?strategy=new&per_page=1`,
      { cache: "no-store" },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalDeConteudos = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />

      <h1>🚧 Em construção</h1>

      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>

      <p className="total">
        {totalDeConteudos !== null ? (
          <>
            <strong>{totalDeConteudos.toLocaleString("pt-BR")}</strong>{" "}
            conteúdos publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados no TabNews."
        )}
      </p>

      <a href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}

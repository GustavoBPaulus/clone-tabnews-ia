"use client";

const formatar = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function calcular(event) {
  event.preventDefault();
  const dados = new FormData(event.currentTarget);
  const preco = Number(dados.get("preco"));
  const pl = Number(dados.get("pl"));
  const pvp = Number(dados.get("pvp"));

  if (!(preco > 0) || !(pl > 0) || !(pvp > 0)) {
    alert(
      "Informe valores maiores que zero.\n" +
        "Empresas com P/L ou P/VP negativos (prejuízo ou patrimônio negativo) não se aplicam à fórmula de Graham.",
    );
    return;
  }

  // LPA (lucro por ação) e VPA (valor patrimonial por ação)
  const lpa = preco / pl;
  const vpa = preco / pvp;

  // Fórmula de Graham: √(22,5 × LPA × VPA)
  const precoJusto = Math.sqrt(22.5 * lpa * vpa);

  const margem = ((precoJusto - preco) / preco) * 100;
  const situacao =
    margem >= 0
      ? `Potencial de valorização: ${margem.toFixed(2)}%`
      : `A ação está ${Math.abs(margem).toFixed(2)}% acima do preço justo`;

  alert(
    `Preço máximo a pagar (Graham): ${formatar(precoJusto)}\n\n` +
      `Cotação atual: ${formatar(preco)}\n` +
      `LPA: ${formatar(lpa)} | VPA: ${formatar(vpa)}\n` +
      situacao,
  );
}

export default function Home() {
  return (
    <main>
      <h1>CALCULE O PREÇO JUSTO DE UMA AÇÃO AQUI</h1>

      <form onSubmit={calcular}>
        <label htmlFor="preco">Cotação atual (R$)</label>
        <input id="preco" name="preco" type="number" step="0.01" min="0" placeholder="Ex: 35.50" required />

        <label htmlFor="pl">P/L</label>
        <input id="pl" name="pl" type="number" step="0.01" min="0" placeholder="Ex: 8.5" required />

        <label htmlFor="pvp">P/VP</label>
        <input id="pvp" name="pvp" type="number" step="0.01" min="0" placeholder="Ex: 1.2" required />

        <button type="submit">Calcular preço justo</button>
      </form>

      <small>
        Fórmula de Graham: Preço Justo = √(22,5 × LPA × VPA), onde LPA =
        Cotação ÷ P/L e VPA = Cotação ÷ P/VP.
      </small>
    </main>
  );
}

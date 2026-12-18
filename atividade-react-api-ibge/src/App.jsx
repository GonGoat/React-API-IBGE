import { useEffect, useState } from "react";

function App() {
  const [estados, setEstados] = useState([]);
  const [cidades, setCidades] = useState([]);
  const [estado, setEstado] = useState("");
  const [cidade, setCidade] = useState("");
  const [mensagem, setMensagem] = useState("Carregando estados...");

  useEffect(() => {
    async function buscarEstados() {
      try {
        const resposta = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome");
        if (!resposta.ok) throw new Error("Erro na consulta");
        const dados = await resposta.json();
        setEstados(dados);
        setMensagem("");
      } catch (erro) {
        setMensagem("Não foi possível carregar os estados.");
      }
    }
    buscarEstados();
  }, []);

  async function selecionarEstado(evento) {
    const id = evento.target.value;
    setEstado(id);
    setCidade("");
    setCidades([]);

    if (!id) {
      setMensagem("");
      return;
    }

    setMensagem("Carregando municípios...");
    try {
      const resposta = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${id}/municipios?orderBy=nome`);
      if (!resposta.ok) throw new Error("Erro na consulta");
      const dados = await resposta.json();
      setCidades(dados);
      setMensagem(`${dados.length} municípios encontrados.`);
    } catch (erro) {
      setMensagem("Não foi possível carregar os municípios.");
    }
  }

  function selecionarCidade(evento) {
    const id = evento.target.value;
    setCidade(id);
    if (id) {
      const nome = cidades.find((item) => String(item.id) === id)?.nome;
      setMensagem(`Cidade selecionada: ${nome}`);
    }
  }

  return (
    <main className="caixa">
      <h1>Consulta de estados e cidades</h1>
      <p>Dados disponíveis pela API do IBGE.</p>

      <label htmlFor="estado">Estado</label>
      <select id="estado" value={estado} onChange={selecionarEstado}>
        <option value="">Selecione um estado</option>
        {estados.map((item) => <option key={item.id} value={item.id}>{item.nome} ({item.sigla})</option>)}
      </select>

      <label htmlFor="cidade">Cidade</label>
      <select id="cidade" value={cidade} onChange={selecionarCidade} disabled={!estado || cidades.length === 0}>
        <option value="">Selecione uma cidade</option>
        {cidades.map((item) => <option key={item.id} value={item.id}>{item.nome}</option>)}
      </select>

      <p className="mensagem">{mensagem}</p>
    </main>
  );
}

export default App;

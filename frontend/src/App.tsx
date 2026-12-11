
import { useState, useEffect } from "react";
import type { FormEvent } from "react";

interface Produto {
    codigo: number;
    nome: string;
    quantidade: number;
    preco: number;
}

const API = `${import.meta.env.BASE_URL}api/produtos`;

function App() {

    const [produtos, setProdutos] = useState<Produto[]>([]);

    const [codigo, setCodigo] = useState("");
    const [nome, setNome] = useState("");
    const [quantidade, setQuantidade] = useState("");
    const [preco, setPreco] = useState("");

    const [editando, setEditando] = useState<number | null>(null);
    const [mensagem, setMensagem] = useState("");

    // GET - Listar produtos

    async function listarProdutos() {
        try {
            const resposta = await fetch(API);

            if (!resposta.ok) {
                throw new Error("Erro ao buscar produtos");
            }

            const dados = await resposta.json();
            setProdutos(dados);
        } catch {
            setMensagem("Não foi possível carregar os produtos.");
        }
    }

    // Executa quando a página é aberta

    useEffect(() => {
        listarProdutos();
    }, []);

    // Limpar formulário

    function limparFormulario() {
        setCodigo("");
        setNome("");
        setQuantidade("");
        setPreco("");
        setEditando(null);
    }

    // POST ou PUT - Cadastrar ou atualizar

    async function salvarProduto(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const produto: Produto = {
            codigo: Number(codigo),
            nome: nome,
            quantidade: Number(quantidade),
            preco: Number(preco)
        };

        const url = editando === null
            ? API
            : `${API}/${editando}`;

        const metodo = editando === null
            ? "POST"
            : "PUT";

        try {
            const resposta = await fetch(url, {
                method: metodo,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(produto)
            });

            if (!resposta.ok) {
                throw new Error(`Erro HTTP ${resposta.status}`);
            }

            limparFormulario();
            setMensagem("Produto salvo com sucesso!");
            await listarProdutos();

        } catch (erro) {
            setMensagem(String(erro));
        }
    }

    // Preencher formulário para edição

    function editarProduto(produto: Produto) {
        setCodigo(String(produto.codigo));
        setNome(produto.nome);
        setQuantidade(String(produto.quantidade));
        setPreco(String(produto.preco));
        setEditando(produto.codigo);
    }

    // DELETE - Remover produto

    async function removerProduto(codigo: number) {

        if (!window.confirm("Deseja remover este produto?")) {
            return;
        }

        try {
            const resposta = await fetch(`${API}/${codigo}`, {
                method: "DELETE"
            });

            if (!resposta.ok) {
                throw new Error("Erro ao remover produto");
            }

            if (editando === codigo) {
                limparFormulario();
            }

            setMensagem("Produto removido!");
            await listarProdutos();

        } catch (erro) {
            setMensagem(String(erro));
        }
    }

    // Interface

    return (
        <main className="max-w-5xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">
                Almoxarifado
            </h1>

            <h2 className="text-xl font-medium mb-4">
                {editando === null
                    ? "Cadastrar produto"
                    : "Editar produto"}
            </h2>

            <form
                onSubmit={salvarProduto}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >

                <input
                    className="border rounded p-3 placeholder:text-gray-600"
                    type="number"
                    placeholder="Código"
                    value={codigo}
                    onChange={e => setCodigo(e.target.value)}
                    min="1"
                    disabled={editando !== null}
                    required
                />

                <input
                    className="border rounded p-3 placeholder:text-gray-600"
                    type="text"
                    placeholder="Nome"
                    value={nome}
                    onChange={e => setNome(e.target.value)}
                    required
                />

                <input
                    className="border rounded p-3 placeholder:text-gray-600"
                    type="number"
                    placeholder="Quantidade"
                    value={quantidade}
                    onChange={e => setQuantidade(e.target.value)}
                    min="0"
                    required
                />

                <input
                    className="border rounded p-3 placeholder:text-gray-600"
                    type="number"
                    placeholder="Preço"
                    value={preco}
                    onChange={e => setPreco(e.target.value)}
                    min="0"
                    step="0.01"
                    required
                />

                <button
                    type="submit"
                    className="bg-primary text-white rounded p-3"
                >
                    {editando === null
                        ? "Adicionar produto"
                        : "Salvar alterações"}
                </button>

                {editando !== null && (
                    <button
                        type="button"
                        onClick={limparFormulario}
                        className="border rounded p-3"
                    >
                        Cancelar
                    </button>
                )}

            </form>

            <p className="my-4">{mensagem}</p>

            <h2 className="text-xl font-medium mt-8 mb-4">
                Produtos cadastrados
            </h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">

                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">Código</th>
                            <th className="p-3">Nome</th>
                            <th className="p-3">Quantidade</th>
                            <th className="p-3">Preço</th>
                            <th className="p-3">Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {produtos.map(produto => (
                            <tr
                                key={produto.codigo}
                                className="border-b"
                            >
                                <td className="p-3">
                                    {produto.codigo}
                                </td>

                                <td className="p-3">
                                    {produto.nome}
                                </td>

                                <td className="p-3">
                                    {produto.quantidade}
                                </td>

                                <td className="p-3">
                                    R$ {produto.preco.toFixed(2)}
                                </td>

                                <td className="p-3">
                                    <button
                                        onClick={() => editarProduto(produto)}
                                        className="text-primary mr-4"
                                    >
                                        Editar
                                    </button>

                                    <button
                                        onClick={() => removerProduto(produto.codigo)}
                                        className="text-red-600"
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

            {produtos.length === 0 && (
                <p className="mt-4 text-gray-600">
                    Nenhum produto cadastrado.
                </p>
            )}

        </main>
    );
}

export default App;
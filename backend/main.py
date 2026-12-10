import json
from pathlib import Path
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

#O HTTPException permite retornar erros HTTP ao cliente.
#Por exemplo, quando alguém tentar remover um produto que não existe, retornaremos o erro 404 Not Found.

app = FastAPI()

# FastAPI rejeita automaticamente produtos que não atendam a essas condições, 
# retornando um erro HTTP 422
class Produto(BaseModel):
    codigo: int = Field(gt=0)
    nome: str = Field(min_length=1)
    quantidade: int = Field(ge=0)
    preco: float = Field(ge=0)
arquivo = Path(__file__).parent / "produtos.json"

def salvar_produtos():
    dados = [] # auxiliary list

    for produto in produtos:
        dados.append(produto.model_dump()) # object to Python dictionary, dados is a list of dictionaries.

    with open(arquivo, "w", encoding="utf-8") as f:
        json.dump(dados, f, indent=4, ensure_ascii=False) # Python dictionary to Json array

def carregar_produtos():
    if not arquivo.exists():
        return []

    with open(arquivo, "r", encoding="utf-8") as f:
        dados = json.load(f) # json array to list of dictionaries

    lista = []

    for dado in dados:
        lista.append(Produto(**dado)) # each dictionary in lista, unquote it, : → = aka make it into a Produto type
    
    return lista

produtos = carregar_produtos()

# get nao tem body
@app.get("/")
def home():
    return {"mensagem": "API do almoxarifado"}

# get nao tem body
@app.get("/produtos")
def visualizar_produtos():
    return produtos

@app.get("/produtos/{codigo}")
def visualizar_produto(codigo: int):
    for produto in produtos:
        if produto.codigo == codigo:
            return produto

    raise HTTPException(
        status_code=404,
        detail="Produto não encontrado"
    )

# o que tá chegando no *body* do http é do tipo Produto
# aqui nessa função ele chama "produto"
@app.post("/produtos", status_code=201)
def adicionar_produto(produto: Produto):
    for p in produtos:
        if p.codigo == produto.codigo:
            raise HTTPException(
                status_code=409,
                detail="Código já cadastrado"
            )

    produtos.append(produto)
    salvar_produtos()
    return produto

@app.delete("/produtos/{codigo}")
def remover_produto(codigo: int):
    for produto in produtos:
        if produto.codigo == codigo:
            produtos.remove(produto)
            salvar_produtos()
            return {"mensagem": "Produto removido"}

    raise HTTPException(
        status_code=404,
        detail="Produto não encontrado"
    )

@app.put("/produtos/{codigo}")
def editar_produto(codigo: int, novo_produto: Produto):
    for produto in produtos:
        if produto.codigo == codigo:
            produto.nome = novo_produto.nome
            produto.quantidade = novo_produto.quantidade
            produto.preco = novo_produto.preco

            salvar_produtos()
            return produto

    raise HTTPException(
        status_code=404,
        detail="Produto não encontrado"
    )
import { banco } from "../database";
import { server } from "../server";
import { produtos_body_schemas } from "./schemas/produtos_schemas";
import { produtos_params_schemas } from "./schemas/produtos_schemas";

interface produtositem {
    id: number,
    nome_produto: string,
    preco: number,
    quantidade: number,
    comprado: boolean | number | string;
}

server.post("/produtos", {
    schema: {
        body: produtos_body_schemas
    }
}, async (req, res) => {
    try {
        const { id_lista, nome_produto, preco, quantidade, comprado } = req.body as { id_lista: number, nome_produto: string, preco: number, quantidade: number, comprado: boolean }
        const [resposta] = await banco.query(
            "INSERT INTO produtos (id_lista, nome_produto, preco, quantidade, comprado) VALUES (?,?,?,?,?)",
            [id_lista, nome_produto, preco, quantidade, comprado]
        )
        res.send(resposta)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "Erro ao adicionar os dados." })
    }
})

server.put('/produtos/:id', {
    schema: {
        params: produtos_params_schemas,
        body: produtos_body_schemas
    }
}, async (req, res) => {
    try {
        const { id } = req.params as { id: number }
        const { id_lista, nome_produto, preco, quantidade, comprado } = req.body as {
            id_lista: number;
            nome_produto: string;
            preco: number;
            quantidade: number;
            comprado: boolean;
        };
        const [resultado] = await banco.query(
            "UPDATE produtos SET id_lista = ?, nome_produto = ?, preco = ?, quantidade = ?, comprado = ? WHERE id = ?",
            [id_lista, nome_produto, preco, quantidade, comprado, id]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "Erro ao atualizar os dados" })
    }
})

server.delete('/produtos/:id', {
    schema: {
        params: produtos_params_schemas
    }
}, async (req, res) => {
    try {
        const { id } = req.params as { id: number }
        const [resposta] = await banco.query(
            "DELETE FROM produtos WHERE id = ?",
            [id]
        )
        res.send(resposta)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "Erro ao deletar dado." })
    }
})

server.get("/produtos", async (req, res) => {
    try {
        const [resposta] = await banco.query(
            "SELECT * FROM produtos"
        ) as [produtositem[], any]

        for (let c = 0; c < resposta.length; c++) {
            if (Number(resposta[c].comprado) > 0) {
                resposta[c].comprado = "Comprado"
            } else {
                resposta[c].comprado = "Não comprado"
            }
        }

        res.send(resposta)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "erro ao consultar os dados" })
    }
})

server.get('/produtos/:id', {
    schema:{
        params: produtos_params_schemas
    }
}, async (req, res) =>{
    try {
        const { id } = req.params as {id : number}
        const [resposta] = await banco.query(
            "SELECT * FROM produtos WHERE id = ?",
            [id]
        )
        res.send(resposta)
    } catch (error) {
        console.error(500)
        res.status(500).send({mensagem: "Erro ao consultar os dados"})
    }
})
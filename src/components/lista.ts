import { banco } from "../database";
import { server } from "../server";
import { lista_create_body_schemas } from "./schemas/lista_schemas";
import { lista_update_body_schemas } from "./schemas/lista_schemas";
import { lista_params_schemas } from "./schemas/lista_schemas";

interface ListaItem {
    id: number;
    nome_lista: string;
    data_criacao: string;
    finalizado: number | string; // Aceita número (do banco) ou texto (após o for)
}

server.post('/listas', {
    schema: {
        body: lista_create_body_schemas
    }

}, async (req, res) => {
    try {
        const { nome_lista, data_criacao, finalizado } = req.body as { nome_lista: string, data_criacao: string, finalizado: boolean }

        const [resultado] = await banco.query(
            "INSERT INTO lista (nome_lista, data_criacao) VALUES (?,?)",
            [nome_lista, data_criacao]
        )

        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ error: "Erro ao inserir a lista" })
    }
})

server.put('/listas/:id', {
    schema: {
        params: lista_params_schemas,
        body: lista_update_body_schemas
    }
}, async (req, res) => {
    try {
        const { id } = req.params as { id: string }
        const { nome_lista, data_criacao, finalizado } = req.body as { nome_lista: string, data_criacao: string, finalizado: boolean }

        const [resultado] = await banco.query(
            "UPDATE lista SET nome_lista = ?, data_criacao = ?, finalizado= ? WHERE id = ?",
            [nome_lista, data_criacao, finalizado, id]
        )

        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "Erro ao atualizar os dados" })
    }
})

server.delete('/listas/:id', {
    schema: {
        params: lista_params_schemas
    }
}, async (req, res) => {
    try {
        const { id } = req.params as { id: string }
        const [resultado] = await banco.query(
            "DELETE FROM lista WHERE id = ?",
            [id]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "erro ao deletar os dados" })
    }
})

server.get("/listas", async (req, res) => {
    try {
        // Aqui você aplica a interface que criou lá em cima:
        const [resultado] = await banco.query(
            "SELECT * FROM lista"
        ) as [ListaItem[], any];

        for (let c = 0; c < resultado.length; c++) {
            if (Number(resultado[c].finalizado) > 0) {
                resultado[c].finalizado = "Finalizado";
            } else {
                resultado[c].finalizado = "Não finalizado";
            }
        }
        res.send(resultado);
    } catch (error) {
        console.error(error);
        res.status(500).send({ mensagem: "Erro ao consultar os dados" });
    }
});

server.get('/listas/:id/produtos', {
    schema: {
        params: lista_params_schemas
    }
}, async (req, res) => {
    try {
        const { id } = req.params as { id: string }
        const [resultado] = await banco.query(
            "SELECT lista.nome_lista, produtos.nome_produto, produtos.preco, produtos.quantidade, produtos.comprado,lista.finalizado FROM lista LEFT JOIN produtos on lista.id = produtos.id_lista WHERE lista.id = ?",
            [id]
        )
        res.send(resultado)
    } catch (error) {
        console.error(error)
        res.status(500).send({ mensagem: "Erro ao consultar os dados" })
    }
})
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};

// src/server.ts
var import_fastify = __toESM(require("fastify"), 1);
var import_cors = __toESM(require("@fastify/cors"), 1);
var server = (0, import_fastify.default)();
server.register(import_cors.default, {
  origin: "*"
});

// src/database.ts
var import_promise = __toESM(require("mysql2/promise"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var banco = import_promise.default.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT)
});

// src/components/schemas/produtos_schemas.ts
var produtos_body_schemas = {
  type: "object",
  required: ["id_lista", "nome_produto", "preco", "quantidade", "comprado"],
  properties: {
    id_lista: {
      type: "number",
      minimum: 1
    },
    nome_produto: {
      type: "string",
      minLength: 1
    },
    preco: {
      type: "number",
      minimum: 1
    },
    quantidade: {
      type: "number",
      minimum: 1
    },
    comprado: {
      type: "boolean"
    }
  }
};
var produtos_params_schemas = {
  type: "object",
  required: ["id"],
  properties: {
    id: {
      type: "number",
      minimum: 1
    }
  }
};

// src/components/produtos.ts
server.post("/produtos", {
  schema: {
    body: produtos_body_schemas
  }
}, (req, res) => __async(null, null, function* () {
  try {
    const { id_lista, nome_produto, preco, quantidade, comprado } = req.body;
    const [resposta] = yield banco.query(
      "INSERT INTO produtos (id_lista, nome_produto, preco, quantidade, comprado) VALUES (?,?,?,?,?)",
      [id_lista, nome_produto, preco, quantidade, comprado]
    );
    res.send(resposta);
  } catch (error) {
    console.error(error);
    res.status(500).send({ mensagem: "Erro ao adicionar os dados." });
  }
}));
server.put("/produtos/:id", {
  schema: {
    params: produtos_params_schemas,
    body: produtos_body_schemas
  }
}, (req, res) => __async(null, null, function* () {
  try {
    const { id } = req.params;
    const { id_lista, nome_produto, preco, quantidade, comprado } = req.body;
    const [resultado] = yield banco.query(
      "UPDATE produtos SET id_lista = ?, nome_produto = ?, preco = ?, quantidade = ?, comprado = ? WHERE id = ?",
      [id_lista, nome_produto, preco, quantidade, comprado, id]
    );
    res.send(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).send({ mensagem: "Erro ao atualizar os dados" });
  }
}));
server.delete("/produtos/:id", {
  schema: {
    params: produtos_params_schemas
  }
}, (req, res) => __async(null, null, function* () {
  try {
    const { id } = req.params;
    const [resposta] = yield banco.query(
      "DELETE FROM produtos WHERE id = ?",
      [id]
    );
    res.send(resposta);
  } catch (error) {
    console.error(error);
    res.status(500).send({ mensagem: "Erro ao deletar dado." });
  }
}));
server.get("/produtos", (req, res) => __async(null, null, function* () {
  try {
    const [resposta] = yield banco.query(
      "SELECT * FROM produtos"
    );
    for (let c = 0; c < resposta.length; c++) {
      if (Number(resposta[c].comprado) > 0) {
        resposta[c].comprado = "Comprado";
      } else {
        resposta[c].comprado = "N\xE3o comprado";
      }
    }
    res.send(resposta);
  } catch (error) {
    console.error(error);
    res.status(500).send({ mensagem: "erro ao consultar os dados" });
  }
}));
server.get("/produtos/:id", {
  schema: {
    params: produtos_params_schemas
  }
}, (req, res) => __async(null, null, function* () {
  try {
    const { id } = req.params;
    const [resposta] = yield banco.query(
      "SELECT * FROM produtos WHERE id = ?",
      [id]
    );
    res.send(resposta);
  } catch (error) {
    console.error(500);
    res.status(500).send({ mensagem: "Erro ao consultar os dados" });
  }
}));

// src/components/schemas/lista_schemas.ts
var lista_create_body_schemas = {
  type: "object",
  required: ["nome_lista", "data_criacao"],
  properties: {
    nome_lista: {
      type: "string",
      minLength: 1
    },
    data_criacao: {
      type: "string",
      minLength: 1
    },
    finalizado: {
      type: "boolean"
    }
  }
};
var lista_update_body_schemas = {
  type: "object",
  required: ["nome_lista", "data_criacao", "finalizado"],
  properties: {
    nome_lista: {
      type: "string",
      minLength: 1
    },
    data_criacao: {
      type: "string",
      minLength: 1
    },
    finalizado: {
      type: "boolean"
    }
  }
};
var lista_params_schemas = {
  type: "object",
  required: ["id"],
  properties: {
    id: {
      type: "string"
    }
  }
};

// src/components/lista.ts
server.post("/listas", {
  schema: {
    body: lista_create_body_schemas
  }
}, (req, res) => __async(null, null, function* () {
  try {
    const { nome_lista, data_criacao, finalizado } = req.body;
    const [resultado] = yield banco.query(
      "INSERT INTO lista (nome_lista, data_criacao) VALUES (?,?)",
      [nome_lista, data_criacao]
    );
    res.send(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Erro ao inserir a lista" });
  }
}));
server.put("/listas/:id", {
  schema: {
    params: lista_params_schemas,
    body: lista_update_body_schemas
  }
}, (req, res) => __async(null, null, function* () {
  try {
    const { id } = req.params;
    const { nome_lista, data_criacao, finalizado } = req.body;
    const [resultado] = yield banco.query(
      "UPDATE lista SET nome_lista = ?, data_criacao = ?, finalizado= ? WHERE id = ?",
      [nome_lista, data_criacao, finalizado, id]
    );
    res.send(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).send({ mensagem: "Erro ao atualizar os dados" });
  }
}));
server.delete("/listas/:id", {
  schema: {
    params: lista_params_schemas
  }
}, (req, res) => __async(null, null, function* () {
  try {
    const { id } = req.params;
    const [resultado] = yield banco.query(
      "DELETE FROM lista WHERE id = ?",
      [id]
    );
    res.send(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).send({ mensagem: "erro ao deletar os dados" });
  }
}));
server.get("/listas", (req, res) => __async(null, null, function* () {
  try {
    const [resultado] = yield banco.query(
      "SELECT * FROM lista"
    );
    for (let c = 0; c < resultado.length; c++) {
      if (Number(resultado[c].finalizado) > 0) {
        resultado[c].finalizado = "Finalizado";
      } else {
        resultado[c].finalizado = "N\xE3o finalizado";
      }
    }
    res.send(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).send({ mensagem: "Erro ao consultar os dados" });
  }
}));

// src/index.ts
server.listen({ port: 3e3 }, () => {
  console.log("Servidor ligado");
});

"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/components/schemas/lista_schemas.ts
var lista_schemas_exports = {};
__export(lista_schemas_exports, {
  lista_create_body_schemas: () => lista_create_body_schemas,
  lista_params_schemas: () => lista_params_schemas,
  lista_update_body_schemas: () => lista_update_body_schemas
});
module.exports = __toCommonJS(lista_schemas_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  lista_create_body_schemas,
  lista_params_schemas,
  lista_update_body_schemas
});

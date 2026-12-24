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

// src/components/schemas/produtos_schemas.ts
var produtos_schemas_exports = {};
__export(produtos_schemas_exports, {
  produtos_body_schemas: () => produtos_body_schemas,
  produtos_params_schemas: () => produtos_params_schemas
});
module.exports = __toCommonJS(produtos_schemas_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  produtos_body_schemas,
  produtos_params_schemas
});

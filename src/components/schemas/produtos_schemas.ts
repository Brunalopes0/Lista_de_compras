export const produtos_body_schemas = {
    type: 'object',
    required: ['id_lista','nome_produto', 'preco', 'quantidade', 'comprado'],
    properties: {
        id_lista: {
            type: 'number',
            minimum: 1
        },
        nome_produto:{
            type: 'string',
            minLength: 1
        },
        preco: {
            type: 'number',
            minimum: 1
        },
        quantidade: {
            type: 'number',
            minimum: 1
        },
        comprado:{
            type:'boolean'
        }
    } 
}

export const produtos_params_schemas = {
    type: 'object',
    required: ['id'],
    properties: {
        id:{
            type: 'number',
            minimum: 1
        }
    }
}
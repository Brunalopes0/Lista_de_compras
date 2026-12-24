export const lista_create_body_schemas = {
    type: 'object',
    required: ['nome_lista', 'data_criacao'],
    properties: {
        nome_lista: {
            type: 'string',
            minLength: 1
        },
        data_criacao: {
            type: 'string',
            minLength: 1
        },
        finalizado: {
            type: 'boolean'
        }
    }
}

export const lista_update_body_schemas = {
    type: 'object',
    required: ['nome_lista', 'data_criacao', 'finalizado'],
    properties: {
        nome_lista: {
            type: 'string',
            minLength: 1
        },
        data_criacao: {
            type: 'string',
            minLength: 1
        },
        finalizado: {
            type: 'boolean'
        }
    }
}

export const lista_params_schemas = {
    type: 'object',
    required: ['id'],
    properties: {
        id: {
            type: 'string'
        }
    }
}
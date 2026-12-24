import fastify from "fastify";
import fastifyCors from "@fastify/cors";

export const server = fastify()

server.register(fastifyCors, {
    origin: "*"
})
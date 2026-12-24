import { server } from "./server";
import "../src/components/produtos"
import "../src/components/lista"

server.listen({ port:3000}, () => {
    console.log("Servidor ligado")
})
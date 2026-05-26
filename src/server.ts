import fastify from 'fastify';
import cors from '@fastify/cors';

const server = fastify({logger: true});

server.register(cors, {
    origin: "*"
});

const teams = [
     {id: 1, name: "ferrari", base: "italy"},
     {id: 2, name: "mercedes", base: "germany"},
     {id: 3, name: "red bull", base: "austria"}
]

const drivers = [
    {id: 1, name: "lewis hamilton", team: "mercedes"},
    {id: 2, name: "max verstappen", team: "red bull"},
    {id: 3, name: "lando norris", team: "mclaren"}
]

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200) 
    return {teams};
});

server.get("/drivers", async(request, response)=>{
    response.type("application/json").code(200)     
    return {drivers};
});

interface DriverParams {
    id: string;
    name: string;
    base: string;   
}

server.get<{Params: DriverParams}>("/drivers/:id", async(request, response)=>{
    const id = parseInt(request.params.id);
    const driver = drivers.find(d => d.id === id);

    if (!driver) {
        response.type("application/json").code(404);
        return {error: "Driver not found"};
    }else{
        response.type("application/json").code(200);
        return {driver};
    }
});

server.get<{ Params: DriverParams }>("/drivers/name/:name", async (request, response) => {

    const name = request.params.name.toLowerCase();

    const driver = drivers.find(
        d => d.name.toLowerCase() === name
    );

    if (!driver) {
        response.code(404);
        return { error: "Driver not found" };
    }

    return { driver };
});

server.listen({port: 3333}, () => {
    console.log("Server running on http://localhost:3333");
});
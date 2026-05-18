import * as http from 'http';

import { getFilerEpisodes, getListEpisodes } from "./controllers/podcasts-controller";
import { request } from 'https';

const server = http.createServer( async (req: http.IncomingMessage, res: http.ServerResponse) => {

    const[baseURL, queryString] = req.url?.split("?") ?? ["", ""];

if (req.method === "GET" && baseURL === "/api/list"){
    await getListEpisodes(req, res);
}

if(req.method === "GET" && baseURL === "/api/episode"){
    await getFilerEpisodes(req, res);
}
);

const port = process.env.PORT;

server.listen(process.env.PORT, () => {
    console.log(`Servidor iniciado na porta ${port}`);
});
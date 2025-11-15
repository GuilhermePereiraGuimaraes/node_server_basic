import { readFile } from "fs/promises";
import http from "http";
import path from "path";


const server = http.createServer(async (req, res) => {

    let filePath;

    if (req.url.startsWith('/styles/')) {
        filePath = path.resolve(`./pages/${req.url}`);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/css');

        try {
            const data = await readFile(filePath, "utf-8");
            return res.end(data);
        }
        catch {
            res.statusCode = 404;
            return res.end("CSS Not Found");
        }
    }


    if (req.url === "/") {
        res.statusCode = 200;
        res.setHeader("Content-Type", 'text/html');
        filePath = path.resolve('./pages/index.html');
    }
    else if (req.url === "/about") {
        res.statusCode = 200;
        res.setHeader("Content-Type", 'text/html');
        filePath = path.resolve('./pages/about.html')
    }
    else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html');
        filePath = path.resolve('./pages/not_found.html');
    }
    const data = await readFile(filePath, "utf-8");
    res.end(data);
});

const port = 3000;
const hostname = "localhost";

server.listen(port, hostname, () => {
    console.log(`Server is running in: http://${hostname}:${port}`);
});
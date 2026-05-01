const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
    });
    res.end(JSON.stringify(data));
}

function sendFile(res, filePath, contentType) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            sendJson(res, 404, { error: "File not found" });
            return;
        }

        res.writeHead(200, {
            "Content-Type": contentType
        });
        res.end(data);
    });
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    if (req.method === "OPTIONS") {
        res.writeHead(204, {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type"
        });
        res.end();
        return;
    }

    if (parsedUrl.pathname === "/" && req.method === "GET") {
        sendFile(res, path.join(__dirname, "public", "index.html"), "text/html; charset=utf-8");
        return;
    }

    if (parsedUrl.pathname === "/style.css" && req.method === "GET") {
        sendFile(res, path.join(__dirname, "public", "style.css"), "text/css; charset=utf-8");
        return;
    }

    if (parsedUrl.pathname === "/client.js" && req.method === "GET") {
        sendFile(res, path.join(__dirname, "public", "client.js"), "application/javascript; charset=utf-8");
        return;
    }

    if (parsedUrl.pathname === "/sum" && req.method === "GET") {
        const a = parseFloat(parsedUrl.query.a);
        const b = parseFloat(parsedUrl.query.b);

        if (Number.isNaN(a) || Number.isNaN(b)) {
            sendJson(res, 400, {
                error: 'Parameters "a" and "b" must be valid numbers'
            });
            return;
        }

        sendJson(res, 200, {
            a: a,
            b: b,
            sum: a + b
        });
        return;
    }

    sendJson(res, 404, {
        error: "Route not found. Use /sum?a=<number>&b=<number>"
    });
});

server.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`);
});
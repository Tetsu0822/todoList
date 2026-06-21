// preflight options API 檢查機制
// 設定OPTIONS API
const http = require('http');

const requestListener = (req, res) => {
    const headers = {
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Length, X-Requested-With',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
        'Content-Type': 'application/json'
    }
    console.log(req.url);
    console.log(req.method);
    if(req.url ==="/" && req.method ==="GET") {
        res.writeHead(200, headers);
        res.write(JSON.stringify({
            "status": "success",
            "data": [],
        }));
        res.end();
    } else if (req.method ==="OPTIONS") { // 本機無法測試，需上傳至伺服器測試
        res.writeHead(200, headers); // 直接回傳 200，讓瀏覽器知道這個 API 是允許的
        // 也可以回傳一些訊息或測試，讓瀏覽器知道這個 API 是允許的
        res.end();
    } else {
        res.writeHead(404, headers);
        res.write(JSON.stringify({
            "status": "error",
            "message": "無此網站路由",
        }));
        res.end();
    }
};

const server = http.createServer(requestListener);
server.listen(3000);
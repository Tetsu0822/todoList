// 實作：取得所有代辦、增加 UUID NPM
// npm install uuid --save
const http = require('http');
const { v4: uuidv4 } = require('uuid');
const errHandle = require('./errorHandle');
const todos = [];

const requestListener = (req, res) => {
    const headers = {
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Length, X-Requested-With',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'PATCH, POST, GET,OPTIONS,DELETE',
        'Content-Type': 'application/json'
    }
    console.log(req.url);
    console.log(req.method);
    // 接收 POST API 的 body 資料
    let body = "";
    // let num = 0;
    req.on("data", chunk => {
        // console.log(chunk);
        body += chunk;
        // 測試重複接收封包資料的次數
        // num += 1;
        // console.log(`接收第 ${num} 個資料`);
    });
    // req.on("end", () => {
    //     console.log(JSON.parse(body));
    // });
    // GET /todos
    if(req.url ==="/todos" && req.method ==="GET") {
        res.writeHead(200, headers);
        res.write(JSON.stringify({
            "status": "success",
            "data": todos,
        }));
        res.end();
    // POST /todos
    } else if (req.url ==="/todos" && req.method ==="POST") {
        // 新增 todo POST API
        req.on("end", () => {
            try {
                const title = JSON.parse(body).title;
                // 判斷 title 是否有值，若沒有值則丟出錯誤
                if (title !== undefined) {

                    const newTodo = {
                        "title": title,
                        "id": uuidv4(),
                    };
                    todos.push(newTodo);
                    console.log(newTodo);
                    res.writeHead(200, headers);
                    res.write(JSON.stringify({
                        "status": "success",
                        "data": todos,
                    }));
                    res.end();
                } else {
                    errHandle(res);

                }
            } catch (error) {
                errHandle(res);
            }
        });
    } else if (req.url ==="/todos" && req.method ==="DELETE") {
        // 刪除所有 todo API
        todos.length = 0; // 清空陣列
        res.writeHead(200, headers);
        res.write(JSON.stringify({
            "status": "success",
            "data": todos,
        }));
        res.end();
    } else if (req.url.startsWith("/todos/") && req.method ==="DELETE") {
        // 刪除特定 todo API
        const id = req.url.split("/").pop(); // 取得 URL 中最後一個斜線後的部分
        const index = todos.findIndex(todo => todo.id === id); // 找到要刪除的 todo 的索引
        if (index !== -1) {
            todos.splice(index, 1); // 刪除該索引的 todo
            res.writeHead(200, headers);
            res.write(JSON.stringify({
                "status": "success",
                "data": todos,
            }));
            res.end();
        } else {
            errHandle(res);
        }
    } else if (req.url.startsWith("/todos/") && req.method ==="PATCH") {
        // 更新特定 todo API
        req.on("end", () => {
            try {
                const todo = JSON.parse(body).title;
                const id = req.url.split("/").pop(); // 取得 URL 中最後一個斜線後的部分
                const index = todos.findIndex(todo => todo.id === id); // 找到要更新的 todo 的索引
                if (todo !== undefined && index !== -1) {
                    todos[index].title = todo; // 更新該索引的 todo 的 title
                    res.writeHead(200, headers);
                    res.write(JSON.stringify({
                        "status": "success",
                        "data": todos,
                    }));
                    res.end();
                } else {
                    errHandle(res);
                }
            } catch (error) {
                errHandle(res);
            }
        });
    } else if (req.method ==="OPTIONS") { // CORS 預檢請求
        res.writeHead(200, headers);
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
server.listen(process.env.PORT || 3000);
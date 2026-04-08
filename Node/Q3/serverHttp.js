const http = require('http');

const products = [
    { pid: 1, name: 'Pen', price: 20 },
    { pid: 2, name: 'Book', price: 35 },
    { pid: 3, name: 'Pencil', price: 4 },
    { pid: 4, name: 'Eraser', price: 5 }
]

const server = http.createServer((req,res) => {
    const path = req.url;
    const method = req.method;

    res.setHeader('content-type', 'application/json');

    if(path == '/products'){
        if(method == 'GET'){
            res.end(JSON.stringify(products));
        } else if(method == 'POST') {
            let body ='';
            req.on('data', (chunk) => {
                body += chunk.toString();
            }).on('end', () => {
                products.push(body);
                console.log(body);
            });
            
            res.end("added in products");

        } else if (method == 'DELETE'){
            products.splice(0,products.length);

            res.end("deleted successfully");

        } else if (method == "PUT"){
            res.end("Products updated successfully");
        }
    } else {
        res.end("Invalid path");
    }
});

server.listen(4000, 'localhost', () => {
    console.log('server has started at port 4000');
    
})
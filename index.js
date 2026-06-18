// 1. Import json-server
const jsonServer = require("json-server")

// 2. create server for running db.json
const RBServer = jsonServer.create()

// set up route/path for json file
const router = jsonServer.router("db.json")

//  create middleware for json-sever
const middleware = jsonServer.defaults()

// setup port for server
const PORT = 3000

// tell server to use router and middleware
RBServer.use(middleware)
RBServer.use(router)

RBServer.listen(PORT,()=>{
    console.log(`Server Started at Port : ${PORT}`);
    
})

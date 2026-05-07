
// imports json server
const jsonServer= require('json-server')     //using require bcoz node is es5

// creating a server for rb-server
const rbServer=jsonServer.create()

// create a path for json file
const router =jsonServer.router('db.json')

// middilware
const middilware=jsonServer.defaults()


// server port no
const PORT=5000



// use middilware ,router and port

rbServer.use(middilware)

rbServer.use(router)


// print when the server runs

rbServer.listen(PORT,()=>{
    console.log(`rb-server started running nin the PORT:${PORT}`);
    
})
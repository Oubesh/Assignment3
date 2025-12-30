// const fs = require("node:fs")
// const readStream = fs.createReadStream("./data.txt")
// const {EventEmitter} = require("node:events")
// const writeStream = fs.createWriteStream("./data.txt.gz")

// Part1:Core modules

// readStream.on('open',()=>{})
// readStream.on('ready',()=>{})
// readStream.on('data',(chunk)=>{
//     console.log(chunk);
// })                                                              (1)


// readStream.on('data',(chunk)=>{
//     writeStream.write(chunk)
// })
// readStream.on('end',()=>{
//     writeStream.end
//     console.log("files copied using streams");
// })                                                              (2)


// readStream.pipe(writeStream);                                   (3)

//                        =====================================================

//Part2: Simple CRUD Operations Using HTTP


//                                           Question.1

// const http = require("node:http");
// const path =require("node:path");
// const fs =require("node:fs/promises");
// let port = 3000;

// const filePath = path.resolve("./users.json");


// async function getUsers() { try{
//     const data = await fs.readFile(filePath);
//     const users = JSON.parse(data);
//     return users;
// }  catch (error){
//     return [];
// }}

// async function saveUsers(users) {
//     await fs.writeFile(filePath , JSON.stringify(users));
// }

// const server = http.createServer(async (req , res)=>{
//     const {url , method}= req
//      if(req.method == "POST" && req.url == "/AddUser"){

//     let body = "";
//     req.on("data", (chunk) => {
//         body += chunk;
//     });
//     req.on("end",async () => {
//         console.log({body});
//         const {name,email}= JSON.parse(body);
//         const users = await getUsers();
//         const emailExist =users.find((user) => user.email == email)
//         if (emailExist){
//             res.writeHead(400,{"content-type":"application/json"});
//             return res.end(JSON.stringify({message : "Email already exists"}));
//         }
//         const newUser = {
//             id : Date.now().toString(),
//             name,
//             email
//          }
//          users.push(newUser);
//          await saveUsers(users);

//          res.writeHead(201, { "Content-Type": "application/json" });
//          return res.end(JSON.stringify({message : "User added successfully"}));
//         });
//     }
    
    //                                        Question2

    // else if(req.method == "PATCH" && req.url.startsWith("/Updateuser")){
    //     const id =req.url.split("/")[2];
    //     let body = "";
    //     req.on("data", (chunk) => {
    //         body += chunk;
    //     })
    //     req.on("end",async () => {
    //         const {name,email} = JSON.parse(body);
    //         const users = await getUsers();
            
    //         const userIndex = users.findIndex(user => user.id === id)
    //         if (userIndex === -1){
    //             res.writeHead(404,{"content-type":"application/json"});
    //             return res.end(JSON.stringify({message : "User not Found"}));
    //         }
    //         if(email && users.some((user , i) => user.email === email && i !=userIndex)){
    //             res.writeHead(400,{"content-type":"application/json"});
    //             return res.end(JSON.stringify({message : "Email Already Exist"}));
    //         }
    //         if(name) users[userIndex].name = name 
    //         if(email) users[userIndex].email = email 


    //         await saveUsers(users)
    //         res.writeHead(200,{"content-type":"application/json"});
    //         return res.end(JSON.stringify({message : "User Updated"}));
    //     })
    // }

    //                                     Question3

    //     else if(req.method == "DELETE" && req.url.startsWith("/Deleteuser")){
    //     const id = req.url.split("/")[2]
    //     const users = await getUsers();
    //     const userIndex = users.findIndex((user) => user.id === id)
    //     if (userIndex === -1){
    //         res.writeHead(404,{"content-type":"application/json"});
    //         return res.end(JSON.stringify({message : "User not Found"}));
    //     }
    //     users.splice(userIndex , 1);

    //     await saveUsers(users);

    //     res.writeHead(200,{"content-type":"application/json"});
    //     return res.end(JSON.stringify({message : "User Deleted succesfully"}));
    // }
 
    //                                 Question5

    //     else if(req.method == "GET" && req.url.startsWith("/getuser")){
    //     const id = req.url.split("/")[2];
    //     const users = await getUsers();

    //     const user = users.find((user)=> user.id === id)
    //     if(!user){
    //         res.writeHead(404,{"content-type":"application/json"});
    //         return res.end(JSON.stringify({message : "User not Found"}));
    //     }

    //     res.writeHead(200,{"content-type":"application/json"});
    //     return res.end(JSON.stringify({message : "Success", user}));
    // } 


//                                     Question4

//      else if(req.method == "GET" && req.url.startsWith("/user")){
//         const users = await getUsers();

//          res.writeHead(200,{"content-type":"application/json"});
//          return res.end(JSON.stringify({message : "Success", users}));
//     }

//     else{
//         res.writeHead(404,{"content-type":"application/json"});
//          return res.end(JSON.stringify({message : "There's no page by this name"}));
//     }})
    

// server.listen(port,()=>{
//         console.log("server is running on port",port);
        
//     })



//PART3:Node Internals:
//Question 1: 
// The Event Loop is a mechanism in Node.js that allows it to handle multiple operations without blocking the program.
//  It continuously checks the call stack and the event queue, and when the call stack is empty,
//  it moves pending callbacks from the queue to the stack for execution.

//Question 2: 
// Libuv is a C library used by Node.js to handle asynchronous operations.
//  It provides the event loop, manages asynchronous I/O,
//  and handles tasks like file system operations, networking, and timers in a non-blocking way

//Question 3: Node.js sends asynchronous tasks (such as file I/O or network requests) to Libuv.
//  Libuv processes these tasks using the event loop and the thread pool if needed. 
// Once the task is completed, its callback is placed in the event queue to be executed by the event loop

//Question 4:  
// Call Stack: Executes synchronous code line by line.
// Event Queue: Stores completed asynchronous callbacks waiting to be executed.
// Event Loop: Monitors the call stack and moves callbacks from the event queue to the call stack when it is empty

//Question 5:
// The Node.js thread pool is a set of worker threads managed by Libuv to handle expensive operations like file system tasks and cryptography.
// The default size is 4 threads, and it can be changed by setting the environment variable

//Question 6:
// Blocking code stops the execution of other tasks until it finishes, 
// while non-blocking code allows Node.js to continue executing other operations. 
// Node.js prefers non-blocking operations by using asynchronous APIs, which improves performance and scalability





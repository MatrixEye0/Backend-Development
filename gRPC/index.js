const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDef = protoLoader.loadSync("todo.proto", {});
// todo.proto file ko read karo. loadSync() = synchronously file load karo.


const grpcObject = grpc.loadPackageDefinition(packageDef);
//Ab gRPC packageDef ko usable gRPC definitions mein convert karta hai.

const todoPackage = grpcObject.todoPackage;
// now we access todopackage and package nikalo

const server = new grpc.Server();
//create server


// CREATE TODO
const createTodo = (call, callback) => { //call ke andar client ki request hoti hai.

    console.log("Request received from client:");
    console.log(call.request);

    callback(null, { // server response
        id: call.request.id,
        text: call.request.text
    });
};


// READ TODOS
const readTodos = (call, callback) => {

    console.log("Read todos request received");

    callback(null, {
        items: [
            {
                id: 1,
                text: "Learn gRPC"
            },
            {
                id: 2,
                text: "Build Todo App"
            }
        ]
    });
};


// Register service = gRPC server, Todo service ke methods ko in JavaScript functions se connect kar do
server.addService(todoPackage.Todo.service, {
    createTodo,
    readTodos
});


// Start server
server.bindAsync(
    "0.0.0.0:40000",
    grpc.ServerCredentials.createInsecure(),
    (error, port) => {

        if (error) {
            console.error(error);
            return;
        }

        console.log(`gRPC server running on port ${port}`);
    }
);
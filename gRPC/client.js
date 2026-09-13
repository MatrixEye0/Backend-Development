const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDef = protoLoader.loadSync("todo.proto", {});

const grpcObject = grpc.loadPackageDefinition(packageDef);

const todoPackage = grpcObject.todoPackage;


// Create client = Mujhe Todo gRPC service ka client do jo localhost:40000 wale server se communicate kare
const client = new todoPackage.Todo(
    "localhost:40000",
    grpc.credentials.createInsecure()
);


// Call server
client.createTodo(
    {
        id: 1,
        text: "Do Laundry"
    },
    (err, response) => {

        if (err) {
            console.error("Error:", err);
            return;
        }

        console.log("Response from server:");
        console.log(response);
    }
);
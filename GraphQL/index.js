const express = require('express')
const {ApolloServer} = require('@apollo/server')
const {expressMiddleware} = require('@as-integrations/express5')
const bodyParser = require('body-parser')
const cors = require('cors')
const {default: axios} =require('axios');

async function startServer(){
    const app= express();
    const server = new ApolloServer({
        // idhar ham dusri api ka data isme combine kar rahe hai jese User api ko todoapi me connect
// typeDefs tell => Meri API mein kya-kya data available hai aur uska structure kya hai?"
        typeDefs : `
        type User{
        id:ID!
        userId: ID!
        name:String!
        username:String!
        email:String!
        }

        type Todo{
        id:ID!
        title: String!
        completed : Boolean
        user: User 
        }

        type Query{
         getTodos:[Todo]
         getAllUser:[User]
         getUser(id:ID!):User
        }
        `,
        // Resolver actual mein data fetch karta hai.
        resolvers: {
         Todo :{
            user : async(todo)=>(
                await axios.get(
                    `https://jsonplaceholder.typicode.com/users/${todo.userId}`
                )
            ).data,
         },

            Query:{
                getTodos:async()=>(await axios.get('https://jsonplaceholder.typicode.com/todos')).data, // yaha wo ata hai jaha se data fetch karoge
                getAllUser:async()=>(await axios.get('https://jsonplaceholder.typicode.com/users')).data,
                 getUser:async(parent,{id})=>(await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)).data
            }
        },
    });
    await server.start();
    app.use(bodyParser.json());
    app.use(cors());

    app.use('/graphql', expressMiddleware(server));
    app.listen(8000, ()=>console.log('Sever Start'))
}
startServer()
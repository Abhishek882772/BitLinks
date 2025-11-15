import {MongoClient} from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {
    useNewUrlParser: true,
};
let client
let clientPromsie
if(!uri){
    throw new Error("Please add your MongoDB URI to .env.local");
}
if(process.env.NODE_ENV==="development"){
    if(!global._mongoClientPromise){
        client=new MongoClient(uri,options);
        global._mongoClientPromise=client.connect();
    }
    clientPromsie=global._mongoClientPromise;
}else{
    client=new MongoClient(uri,options);
    clientPromsie=client.connect();
}
export default clientPromsie;
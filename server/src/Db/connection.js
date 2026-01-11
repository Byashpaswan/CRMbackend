const mongoose = require('mongoose');

const connectToDb = async()=>{

    try{
        const conn = await mongoose.connect(process.env.DBURL);
        console.log("database connected successfully:",conn.connection.host);


    }
    catch(err){
        console.log("err during db connect",err);
        process.exit(1);

    }
}

module.exports = connectToDb;
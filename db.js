const mongoose = require('mongoose');
const connectdb = async()=>{
    try{
    await mongoose.connect("mongodb+srv://lasyabeedupalli_db_user:iryyZM56FnYDAG56@products.sszdzhp.mongodb.net/?appName=Products")
    console.log("db connected")
}catch (err){
    console.log(err)
}
}

module.exports = connectdb;
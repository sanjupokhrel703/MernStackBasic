const mongoose = require('mongoose')
exports.connectDatabase = async () => {
   await mongoose.connect("mongodb+srv://sanjupokhrel703:LkpH7pKvLv6qxyMo@cluster0.dsfzlhx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
   console.log("Database connected successfully");
}

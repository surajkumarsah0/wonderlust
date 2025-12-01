const mongoose=require("mongoose")
const listing=require("../models/listings")
const intData=require("./data")

let db_url="mongodb://127.0.0.1:27017/wanderlust"
main().then(()=>{
    console.log("db connected succesfully")
}).catch(err=>console.log("db not connexted!!"))

async function main() {
    mongoose.connect(db_url)
}
async function intializeDb() {
    await listing.deleteMany({})
   intData.data=intData.data.map((obj)=>({...obj,owner: '679a3be0fad0f14326acb365'}))
    await listing.insertMany(intData.data)

    console.log("data is initialized!!")
}
intializeDb()

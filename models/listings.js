const mongoose=require("mongoose")
const {Schema}=mongoose
const Review=require("./review.js")
let listingSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    image:{
        type: String,
        set : (v)=>v === "" ? "https://th.bing.com/th/id/OIP.yX2CySv1fMjRbdsRCDJhXQHaE6?rs=1&pid=ImgDetMain" : v

    },
    price: Number,
    location: String,
    country: String,
    reviews:[
        {
        type: Schema.Types.ObjectId,
        ref: "Review"
        }
    ],
    owner:{
        type: Schema.Types.ObjectId,
        ref:"User"
    }
})

// middleware
listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({ _id : {$in :listing.reviews}})
    }
})




const listing=new mongoose.model("List",listingSchema)
module.exports=listing
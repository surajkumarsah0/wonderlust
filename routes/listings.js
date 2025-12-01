const express=require("express")
const router=express.Router()
const wrapAsync=require("../utils/wrapAsync.js")
const {listingSchema}=require("../schemaValidation.js")
const CustomError=require("../utils/CustomError.js")
const listing=require("../models/listings")
const { isLoggedIn,isOwner,validateListings} = require("../middleware.js")



// root route or main route
router.get("/",wrapAsync(async (req,res)=>{
    let lists=await listing.find({})
    res.render("./listings/index.ejs",{lists})
}))
// create new route(get)
router.get("/new",isLoggedIn,(req,res)=>{
    res.render("./listings/create.ejs")
})
// create new list route(post)
router.post("/",isLoggedIn,validateListings, wrapAsync(async(req,res,next)=>{
        let newList=req.body.listings
        newList.owner=req.user._id
        await listing.create(newList).then((result)=>{
            console.log(result)
        }).catch(err => console.log(err))
        req.flash("success","New Listing Created!")
        res.redirect("/listings")
    
}))

// show route
router.get("/:id",wrapAsync(async (req,res)=>{
    let {id} =req.params;
    let  lists=await listing.findById(id).populate({path:"reviews",populate:{path : "author"},}).populate("owner")
    if(!lists)
        {
        req.flash("failure","Listing you are searching for not exist")
        res.redirect("/listings")
    }
    res.render("./listings/show.ejs",{lists})

}))

// edit route
router.get("/:id/edit",isLoggedIn,wrapAsync(async(req,res)=>{
    let {id}=req.params
    const lists=await listing.findById(id)
    res.render("./listings/edit.ejs",{lists})
 }))
// update route
router.put("/:id",isLoggedIn,isOwner,validateListings,wrapAsync(async(req,res)=>{
    let {id}=req.params
    let lists=req.body.listings
    // console.log(lists)
    if(!lists)
        {
        req.flash("failure","Listing you are searching for not exist")
        return res.redirect("/listings")
    }
    await listing.findByIdAndUpdate(id,lists)
    req.flash("success"," Listing Updated Successfully!")
    res.redirect(`/listings/${id}`)
 }))
//  delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id}=req.params
 let result=  await listing.findByIdAndDelete(id)
 req.flash("success","Listing Deleted Successfully!")
    return res.redirect("/listings")
}))

module.exports=router
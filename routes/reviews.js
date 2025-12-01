const express=require("express")
const router=express.Router({mergeParams:true})
const wrapAsync=require("../utils/wrapAsync.js")
const {reviewSchema}=require("../schemaValidation.js")
const CustomError=require("../utils/CustomError.js")
const Review=require("../models/review.js")
const listing=require("../models/listings")
const {validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js")

// / post reviews route
router.post("/",isLoggedIn,validateReview,wrapAsync(async(req,res,next)=>{
    let listings=await listing.findById(req.params.id)
    // console.log(listings)
    let newReview=new Review(req.body.review)
    newReview.author=req.user._id
    listings.reviews.push(newReview)
    // console.log(listings)
    await Review.create(newReview)
    await listing.create(listings)
    // console.log(result1,result2)
    req.flash("success","Review Posted!")
    res.redirect( `/listings/${req.params.id}`)
    
}))
// route delete route
router.delete("/:reviewid",isLoggedIn,isReviewAuthor,wrapAsync(async(req,res)=>{
    let{id,reviewid}=req.params
    await Review.findByIdAndDelete(reviewid)
    await listing.findByIdAndUpdate(id,{$pull: {reviews:reviewid}})
    req.flash("success","Review Deleted!")
    res.redirect(`/listings/${id}`)
}))






module.exports=router
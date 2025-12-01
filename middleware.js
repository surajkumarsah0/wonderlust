const listing=require("./models/listings")
const{listingSchema,reviewSchema}=require("./schemaValidation")
const Review=require("./models/review")

module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl
        req.flash("failure","you must be logged in to create listings!")
        return res.redirect("/login")
    }
    next()
}
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl
    }
    next()
        
}

module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params
       let listings=await listing.findById(id)
    if(!listings.owner._id.equals(req.user._id)  )
         {
            req.flash("failure","you are not the owner of the listings")
            return res.redirect(`/listings/${id}`)
         }
         next()
}
module.exports.validateListings=(req,res,next)=>{
    let result=req.body
    let {error}=listingSchema.validate(result)
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",")
        throw new CustomError("400",errMsg)
    }
    else{
        next()
    }
}
module.exports.validateReview=(req,res,next)=>{
    let{error}=reviewSchema.validate(req.body)
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",")
        throw new CustomError("400",errMsg)
    }
    else{
        next()
    }
    
}
module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewid}=req.params
       let review=await Review.findById(reviewid)
    if(!review.author._id.equals(req.user._id)  )
         {
            req.flash("failure","you are not author of review")
            return res.redirect(`/listings/${id}`)
         }
         next()
}
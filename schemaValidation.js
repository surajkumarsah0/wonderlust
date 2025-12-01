// this is not actualy model (mongoose ) schema this is noly for server side validation

const Joi = require('joi');
module.exports.listingSchema=Joi.object({
    listings: Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        price:Joi.number().required().min(0),
        country:Joi.string().required(),
        location:Joi.string().required(),
        image:Joi.allow("",null)

    }).required()
})


module.exports.reviewSchema=Joi.object({
    review : Joi.object({
        comment:Joi.string().required(),
        rating:Joi.number().min(1).max(5).default(3).required()
    }).required()
})
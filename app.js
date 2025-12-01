const express=require("express")
const app=express()
const mongoose=require("mongoose")
const path=require("path")
const methodOverride = require('method-override')
const ejsMate = require('ejs-mate')
const CustomError=require("./utils/CustomError.js")
const expressSession=require("express-session")
const flash=require("connect-flash")
const passport=require("passport")
const LocalStrategy=require("passport-local").Strategy
const User=require("./models/user.js")



const listingRouter=require("./routes/listings.js")
const reviewsRouter=require("./routes/reviews.js")
const userRouter=require("./routes/user.js")
const user = require("./models/user.js")

app.set("view engine","ejs")
app.set("views",path.join(__dirname,"views"))

app.use(express.static(path.join(__dirname,"/public")))
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(methodOverride("_method"))
app.engine('ejs', ejsMate);

// db connection
let db_url="mongodb://127.0.0.1:27017/wanderlust"
main().then(()=>{
    console.log("db connected succesfully")
}).catch(err=>console.log("db not connexted!!"))
async function main() {
    mongoose.connect(db_url)
}
const sessionOptions=
    {
        secret:"thisissecretstring",
        resave:false, 
        saveUninitialized :true,
        cookie:{
            expires: Date.now() + 7*24*60*60*1000,
            httpOnly:true,
            maxAge: 7*24*60*60*1000
        }
    }

app.use(expressSession(sessionOptions))
app.use(flash())
// initializing passwords before using it
app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()));
// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
// app.get("/demouser", async(req,res)=>{
//     const demoUser=new User({
//         username:"suraj kumar sah",
//         email:"surajsah@gmail.com",
//     })
//     let registeredUser=await User.register(demoUser,"hello world")
//     res.send(registeredUser)
// })



app.use((req,res,next)=>{
    res.locals.success=req.flash("success")
    res.locals.failure=req.flash("failure")
    res.locals.currentUser=req.user
    next()
})

// root route
app.get("/",(req,res)=>{
    res.send("this is root")
})

// routers
app.use("/listings",listingRouter)
app.use("/listings/:id/reviews",reviewsRouter)
app.use("/",userRouter)


app.all("*",(req,res,next)=>{
    next(new CustomError(404,"Page not found"))
})


// middleware
app.use((err,req,res,next)=>{
    let{statusCode=500,message="something went wrong!"}=err
    res.render("./listings/error.ejs",{message})
})

app.listen(3000,()=>{
    console.log("app is listening at 3000")
})
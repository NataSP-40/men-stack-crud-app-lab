const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const morgan = require("morgan");
const path = require("path");

const app = express();

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

//Import Cake model
const Cake = require('./models/cake.js') //import cake model

//midleware
app.use(express.urlencoded({ extended: true}));
app.use(methodOverride("_method"));
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "public")));
// -------GET

// app.get("/", async (req, res) => {
//     res.send("Hello, friend!")
// })// test

app.get("/", async (req, res) => {
    res.render("index.ejs");
});

//-----Index Route - get all cakes
app.get("/cakes", async (req, res) => {
    const allCakes = await Cake.find({});
    console.log(allCakes); // log the cakes
    //res.send("Welcome to the index page!")
    res.render("cakes/index.ejs", {cakes: allCakes});
});

//-----NEW route
app.get("/cakes/new", (req, res) => {
    console.log("Form Page for User")
    res.render("cakes/new.ejs");
});

//-----POST route
app.post("/cakes", async (req, res) => {
    // build create functionality
    if (req.body.inStock === "on") {
        req.body.inStock = true;
    } else {
        req.body.inStock = false;
    }
    await Cake.create(req.body);
    res.redirect("/cakes");
});

//-----SHOW route
app.get("/cakes/:cakeId", async (req, res) => {
    const foundCake = await Cake.findById(req.params.cakeId);
    console.log(foundCake);
    res.render("cakes/show.ejs", { cake: foundCake });
});

//-----DELETE route
app.delete("/cakes/:cakeId", async (req, res) => {
    await Cake.findByIdAndDelete(req.params.cakeId);
    res.redirect("/cakes");
});

//-----EDIT Route
app.get("/cakes/:cakeId/edit", async (req, res) => {
    const foundCake = await Cake.findById(req.params.cakeId);
    console.log(foundCake);
    res.render("cakes/edit.ejs", {
        cake: foundCake,
    });
});

//-----UPDATE route
app.put("/cakes/:cakeId", async (req, res) => {
    if (req.body.inStock === "on") {
        req.body.inStock = true;
    } else {
        req.body.inStock = false;
    }
    await Cake.findByIdAndUpdate(req.params.cakeId, req.body);
    res.redirect(`/cakes/${req.params.cakeId}`);
});

app.listen(3000, () => {
    console.log("Listening on port 3000");
});
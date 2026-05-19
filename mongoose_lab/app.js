const mongoose = require("mongoose");
const express = require("express");

const app = express();

app.use(express.static("public"));
app.use(express.json());

const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: String,
    age: Number
}, { versionKey: false });

const User = mongoose.model("User", userSchema);

async function main() {

    try {

        await mongoose.connect("mongodb://127.0.0.1:27017/usersdb");

        app.listen(3000);

        console.log("Server started: http://localhost:3000");

    } catch(err) {

        console.log(err);
    }
}

main();

// ================= GET ALL =================

app.get("/api/users", async (req, res) => {

    const users = await User.find({});

    res.send(users);
});

// ================= GET BY ID =================

app.get("/api/users/:id", async (req, res) => {

    const id = req.params.id;

    const user = await User.findById(id);

    if(user) {
        res.send(user);
    } else {
        res.sendStatus(404);
    }
});

// ================= CREATE =================

app.post("/api/users", async (req, res) => {

    if(!req.body) return res.sendStatus(400);

    const user = new User({
        name: req.body.name,
        age: req.body.age
    });

    await user.save();

    res.send(user);
});

// ================= UPDATE =================

app.put("/api/users", async (req, res) => {

    if(!req.body) return res.sendStatus(400);

    const id = req.body.id;

    const newUser = {
        name: req.body.name,
        age: req.body.age
    };

    const user = await User.findOneAndUpdate(
        { _id: id },
        newUser,
        { new: true }
    );

    if(user) {
        res.send(user);
    } else {
        res.sendStatus(404);
    }
});

// ================= DELETE =================

app.delete("/api/users/:id", async (req, res) => {

    const id = req.params.id;

    const user = await User.findByIdAndDelete(id);

    if(user) {
        res.send(user);
    } else {
        res.sendStatus(404);
    }
});

// ================= CLOSE APP =================

process.on("SIGINT", async () => {

    await mongoose.disconnect();

    console.log("Application closed");

    process.exit();
});
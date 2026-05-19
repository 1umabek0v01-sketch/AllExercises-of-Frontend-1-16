const express = require("express");
const Sequelize = require("sequelize");
const bodyParser = require("body-parser");

const app = express();
const urlencodedParser = bodyParser.urlencoded({ extended: false });

app.set("view engine", "hbs");

// ================= DB =================
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "metanit.db",
  define: { timestamps: false }
});

// ================= MODEL =================
const User = sequelize.define("user", {
  id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: Sequelize.STRING, allowNull: false },
  age: { type: Sequelize.INTEGER, allowNull: false }
});

// ================= SYNC =================
sequelize.sync().then(() => {
  app.listen(3000, () => console.log("Server running http://localhost:3000"));
});

// ================= READ =================
app.get("/", async (req, res) => {
  const users = await User.findAll({ raw: true });
  res.render("index", { users });
});

// ================= CREATE PAGE =================
app.get("/create", (req, res) => {
  res.render("create");
});

// ================= CREATE =================
app.post("/create", urlencodedParser, async (req, res) => {
  await User.create({
    name: req.body.name,
    age: req.body.age
  });
  res.redirect("/");
});

// ================= EDIT PAGE =================
app.get("/edit/:id", async (req, res) => {
  const user = await User.findByPk(req.params.id);
  res.render("edit", { user });
});

// ================= UPDATE =================
app.post("/edit", urlencodedParser, async (req, res) => {
  await User.update(
    { name: req.body.name, age: req.body.age },
    { where: { id: req.body.id } }
  );
  res.redirect("/");
});

// ================= DELETE =================
app.post("/delete/:id", async (req, res) => {
  await User.destroy({ where: { id: req.params.id } });
  res.redirect("/");
});
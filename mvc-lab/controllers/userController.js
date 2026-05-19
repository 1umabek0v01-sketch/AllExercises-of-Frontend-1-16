const User = require('../models/user');

exports.getUsers = (req, res) => {
  res.render('users', { users: User.getAll() });
};

exports.addUser = (req, res) => {
  if (!req.body.name || req.body.name.trim() === "") {
    return res.redirect('/users');
  }

  User.add(req.body.name);
  res.redirect('/users');
};

exports.deleteUser = (req, res) => {
  User.delete(parseInt(req.params.id));
  res.redirect('/users');
};

exports.editPage = (req, res) => {
  const user = User.getById(parseInt(req.params.id));
  res.render('edit', { user });
};

exports.updateUser = (req, res) => {
  User.update(parseInt(req.params.id), req.body.name);
  res.redirect('/users');
};
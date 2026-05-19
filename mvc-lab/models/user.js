let users = [];
let id = 1;

module.exports = {
  getAll: () => users,

  add: (name) => {
    users.push({ id: id++, name });
  },

  delete: (idToDelete) => {
    users = users.filter(u => u.id !== idToDelete);
  },

  getById: (id) => {
    return users.find(u => u.id === id);
  },

  update: (id, newName) => {
    const user = users.find(u => u.id === id);
    if (user) user.name = newName;
  }
};
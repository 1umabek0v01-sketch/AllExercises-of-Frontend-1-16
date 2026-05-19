const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController'); // ВАЖНО

router.get('/users', controller.getUsers);
router.post('/users', controller.addUser);
router.get('/users/delete/:id', controller.deleteUser);
router.get('/users/edit/:id', controller.editPage);
router.post('/users/edit/:id', controller.updateUser);

module.exports = router;
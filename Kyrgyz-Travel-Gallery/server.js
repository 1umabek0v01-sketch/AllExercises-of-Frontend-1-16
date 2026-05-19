const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');

app.use('/static', express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(express.urlencoded({ extended: true }));

const users = [
 {
   name: 'Горнолыжная база Каракол',
   lab: 'Tour 1',
   description: 'Популярный курорт Кыргызстана',
   img: '/static/img/karakol.jpg'
 },
 {
   name: 'Озеро Иссык-Куль',
   lab: 'Tour 2',
   description: 'Главная туристическая зона Кыргызстана',
   img: '/static/img/issykkul.jpg'
 },
 {
   name: 'Суусамыр',
   lab: 'Tour 3',
   description: 'Красивые горные пейзажи Кыргызстана',
   img: '/static/img/suusamyr.jpg'
 }
];

const storage = multer.diskStorage({
 destination: function(req, file, cb) {
   cb(null, 'uploads/');
 },
 filename: function(req, file, cb) {
   cb(null, Date.now() + '-' + file.originalname);
 }
});

const upload = multer({ storage: storage });

app.get('/', (req, res) => {
 res.render('index');
});

app.get('/project', (req, res) => {
 res.render('project', { users });
});

app.get('/upload', (req, res) => {
 res.send(`
 <html>
 <head>
 <script src='https://cdn.tailwindcss.com'></script>
 </head>
 <body class='bg-blue-100 flex items-center justify-center h-screen'>
   <form action='/upload' method='POST' enctype='multipart/form-data'
   class='bg-white p-10 rounded-xl shadow-xl'>
     <h1 class='text-2xl font-bold mb-5'>Загрузка изображения</h1>

     <input type='file' name='imageFile'
     class='mb-5 border p-2 w-full'>

     <button class='bg-blue-900 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition'>
       Upload
     </button>
   </form>
 </body>
 </html>
 `);
});

app.post('/upload', upload.single('imageFile'), (req, res) => {
 res.send(`
 <html>
 <head>
 <script src='https://cdn.tailwindcss.com'></script>
 </head>
 <body class='bg-green-100 flex items-center justify-center h-screen'>
   <div class='bg-white p-10 rounded-xl shadow-xl text-center'>
     <h1 class='text-3xl font-bold text-green-700 mb-5'>
       Файл успешно загружен
     </h1>

     <img src='/uploads/${req.file.filename}'
     class='w-96 rounded-xl shadow-lg mx-auto'>
   </div>
 </body>
 </html>
 `);
});

app.get('/api/users', (req, res) => {
 res.json(users);
});

app.listen(3001, () => {
 console.log('Server started on http://localhost:3001');
});

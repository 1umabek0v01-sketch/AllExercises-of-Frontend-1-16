const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');

const app = express();

app.engine('handlebars', exphbs.engine({
 defaultLayout: false,
 partialsDir: path.join(__dirname, 'views/partials')
}));

app.set('view engine', 'handlebars');

app.use(express.static('public'));

const portfolioData = {
 name: 'Bayel Jumabekov',
 bio: 'IT student from Kyrgyzstan. Node.js Developer and Travel Enthusiast.',
 about: 'I study Programming and Information Systems and love modern web technologies.',
 photo: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
 contacts: {
   email: 'bayel@example.com',
   github: 'github.com/bayeldev'
 },
 skills: ['Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
 projects: [
   {
     title: 'Kyrgyz Travel',
     description: 'Tourism platform for Кыргызстан',
     link: 'https://example.com'
   },
   {
     title: 'Weather App',
     description: 'Weather application using API',
     link: 'https://example.com'
   },
   {
     title: 'Portfolio Website',
     description: 'Personal portfolio web app',
     link: 'https://example.com'
   }
 ]
};

app.get('/', (req, res) => {
 res.redirect('/handlebars');
});

app.get('/handlebars', (req, res) => {
 res.render('portfolio', portfolioData);
});

app.get('/pug', (req, res) => {
 res.render('portfolio-pug.pug', portfolioData);
});

app.get('/about', (req, res) => {
 res.render('about', portfolioData);
});

app.get('/user/:name', (req, res) => {

 const userName = req.params.name;

 res.render('portfolio', {
   ...portfolioData,
   name: userName
 });
});

app.use((req, res) => {
 res.status(404).render('404', {
   url: req.originalUrl
 });
});

app.listen(3000, () => {
 console.log('Server running on http://localhost:3000');
});

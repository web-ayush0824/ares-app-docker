const express = require('express');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

const URL = 'http://127.0.0.1:8000/api/';


app.get('/', async (req, res) => {
    try {
        const response = await fetch(URL); 
        const result = await response.json();

        res.render('index', { data: result });
    } catch (err) {
        console.error('Error:', err);
        res.status(500).send('Internal Server Error');
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

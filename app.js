const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Node Server is running');
});

app.use('/users', require('./routes/users'));

app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});

module.exports = app;

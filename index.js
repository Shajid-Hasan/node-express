const express = require('express');
const cors = require('cors');
const users = require('./userManagement.json');
const app = express();
const port = process.env.PORT || 5000

app.use(cors());

app.get('/', (req, res) => {
    res.send("users server is available")
})

app.get('/users', (req, res) => {
    res.send(users);
})

app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(id)
    const userId = users.find(user => user.id === id) || {};
    res.send(userId)
})

app.listen(port, (req, res) => {
    console.log(`Users server started on port: ${port}`)
})
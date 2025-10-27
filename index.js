const express = require('express');
const app = express();

const cors = require('cors');

const port = process.env.PORT || 3000;

app.use(cors());
// middleware
app.use(express.json());

app.get('/', (req, res) => {
    res.send('User Server is running');
})

const users = [
    { id: '1', name: 'sakib', email: 'sakib@gmail.com' },
    { id: '2', name: 'sadman', email: 'sadman@gmail.com' },
    { id: '3', name: 'Abrar', email: 'abbrar@gmail.com' }
]

app.get('/users', (req, res) => {
    res.send(users);
})

app.post('/users', (req, res) => {
    console.log('user post method');
    console.log(req.body);
    const newUser = req.body;
    newUser.id = (users.length + 1).toString();
    users.push(newUser);
    res.send(newUser);

})

app.listen(port, () => {
    console.log(`User server running at port ${port}`);
})
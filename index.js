const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let users = [
    { id: '1', name: 'sakib', email: 'sakib@gmail.com' },
    { id: '2', name: 'sadman', email: 'sadman@gmail.com' },
    { id: '3', name: 'abrar', email: 'abbrar@gmail.com' },
];

app.get('/', (req, res) => {
    res.send('User Server is running');
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    console.log('user post method');
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const newUser = {
        id: (users.length + 1).toString(),
        name,
        email,
    };

    users.push(newUser);
    console.log('New user added:', newUser);

    res.json(newUser);
});

app.listen(port, () => {
    console.log(`✅ User server running at port ${port}`);
});

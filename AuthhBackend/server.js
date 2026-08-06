const mongoose = require('mongoose');
const express = require('express');
const multer = require('multer');
const path = require('path');
const cors = require('cors');

const User = require('./models/User');

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

mongoose.connect('mongodb://localhost:27017/authDB')
    .then(() => {
        console.log('Connected to MongoDb')
    });

const Storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: Storage });

app.post('/register', upload.single('image'), async (req, res) => {
    console.log(req.body);

    const { name, email, password } = req.body;
    console.log("Email: ", email);
    const user = new User({
        name: name,
        email: email,
        password: password,
        image: req.file ? req.file.path : null
    });
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.json({
            success: false,
            message: "Email already registered"
        });
    }

    await user.save();
    res.json({
        success: true,
        message: 'User registered successfully'
    });
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email, });
    if (!user) {
        return res.json({
            success: false,
            message: 'Email not found'
        });
    }

    if (user.password !== password) {
        return res.json({
            success: false,
            message: 'Wrong password'
        })
    }

    res.json({
        success: true,
        message: 'User logged in successfully',
        user: user
    });
});

app.get('/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
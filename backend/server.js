const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Faculty = require('./models/Faculties'); // Adjust the path as necessary

const app = express();

// Middleware - Configure body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(cors());

// Log all requests
// app.use((req, res, next) => {
//     console.log(`${req.method} ${req.url}`);
//     console.log('Headers:', req.headers);
//     console.log('Body:', req.body);
//     next();
// });

// MongoDB connection
const mongoURI = 'mongodb://127.0.0.1:27017/field_project';
mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
})
.then(() => {
    console.log('MongoDB connected successfully');
    const PORT =  3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
})
.catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
});

mongoose.connection.on('error', err => {
    console.error('MongoDB connection error:', err);
    
});

mongoose.connection.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

app.get('/', async (req, res) => {
    res.json({ message: 'Server is working!' });
});
// Faculty route with detailed logging
app.get('/test', async (req, res) => {
    //  console.log(req.body);
    
    // if (!req.body || !req.body.empCode) {
    //     console.log('Error: No empCode provided');
    //     return res.status(400).json({ error: 'Employee code is required' });
    // }

    try {
        // console.log('Searching for faculty with empCode:', req.body.empCode);
        const faculty = await Faculty.find();
        if (!faculty) {
            // console.log('Faculty not found');
            return res.status(404).json({ message: 'Faculty not found' });
        }
        
        // console.log('Faculty found:', faculty);
        res.json(faculty);
    } catch (err) {
        // console.error('Error in faculty route:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// Route to get all faculty members
app.get('/faculties', async (req, res) => {
    try {
        const faculties = await Faculty.find();
        // console.log('Fetched Faculties:', faculties); // Add logging here
        if (!faculties || faculties.length === 0) {
            return res.status(404).json({ message: 'No faculty data found' });
        }
        res.send({ payload: faculties });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});


// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something broke!' });
});

// Start the server


const express = require('express');
const app = express();

app.use(express.json());
const PORT = 3000;

//defining a root route "/" which response with a welcome message
app.get('/', (req, res) => {
    res.send(" Welcome to my express server!");
});

// defining the '/about' route, returning application info and metadata
app.get('/about', (req, res) => {
    res.json({
        message: 'This is the about route',
        author: 'Daizy'
    });
});

//user parameter route, which captures the dynamic user id from the URL path parameter
app.get('/users/:id', (req, res) => {
    const id = req.params.id;
    res.json({userId: id})
});


// search query route: reads the query string parameter 'q and returns it
app.get('/search', (req, res) => {
    const query = req.query.q;
    res.json({ searchQuery: query || 'No query provided' });
});

//error handler-handles all requests matching no existing routes
app.use((req, res) => {
  res.status(404).json({ error: '404: Not Found' });
});


//server initialization
app.listen(PORT, () => {
    console.log(`Server is workking on port http://localhost:${PORT}`)
});

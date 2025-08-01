// server.js

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory book storage
let books = [];
let currentId = 1;

// Create a book
app.post('/books', (req, res) => {
    const { title, author, price } = req.body;
    if (!title || !author || !price) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const newBook = {
        id: currentId++,
        title,
        author,
        price
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// Get all books
app.get('/books', (req, res) => {
    res.json(books);
});

// Get book by ID
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
});

// Update a book (title/author)
app.put('/books/:id', (req, res) => {
    const { title, author } = req.body;
    const book = books.find(b => b.id === parseInt(req.params.id));

    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }

    if (title) book.title = title;
    if (author) book.author = author;

    res.json(book);
});

// Delete a book
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Book not found' });
    }

    books.splice(index, 1);
    res.json({ success: true });
});

// Search books by title and/or author
app.get('/search', (req, res) => {
    const { title, author } = req.query;
    const results = books.filter(book => {
        const matchTitle = title ? book.title.toLowerCase().includes(title.toLowerCase()) : true;
        const matchAuthor = author ? book.author.toLowerCase().includes(author.toLowerCase()) : true;
        return matchTitle && matchAuthor;
    });

    if (results.length === 0) {
        return res.status(404).json({ message: 'No books found' });
    }

    res.json(results);
});

// Start server
app.listen(PORT, () => {
    console.log(`📚 Book API is running at http://localhost:${PORT}`);
});

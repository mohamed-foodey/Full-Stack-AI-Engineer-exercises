const express = require('express')
const app = express()
app.use(express.json()) //middleware

let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
  { id: 3, title: "Eloquent JavaScript", author: "Marijn Haverbeke" },
  { id: 4, title: "You Don't Know JS", author: "Kyle Simpson" },
  { id: 5, title: "Atomic Habits", author: "James Clear" }
];

// get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// get single book by id
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id == parseInt(req.params.id));
  if (!book) return res.status(404).send('Book not found');
  res.json(book);
});

// add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  const newBook = { id: books.length + 1, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// update a book by id
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id == parseInt(req.params.id));
  if (!book) return res.status(404).send('Book not found');

  const { title, author } = req.body;
  book.title = title;
  book.author = author;
  res.json(book);
});

// delete a book by id
app.delete('/books/:id', (req, res) => {
  const book = books.find(b => b.id == parseInt(req.params.id));
  if (!book) return res.status(404).send('Book not found');

  books = books.filter(b => b.id != parseInt(req.params.id));
  res.json({ message: 'Book deleted' });
});

app.listen(3000, ()=>{
    console.log("server is runing")
})
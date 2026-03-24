const express = require('express');
const app = express();
const PORT = 3000;


const products = [
  { id: 1, name: 'Samsung Galaxy', price: 900 },
  { id: 2, name: 'iPhone 15', price: 1200 },
  { id: 3, name: 'MacBook Pro', price: 2500 }
];



app.get('/', (req, res) => {
  res.send('welcome to my site');
});

app.get('/skills', (req, res) => {
  res.send(`
    <ul>
      <li>JavaScript</li>
      <li>Node.js</li>
      <li>Express</li>
    </ul>
  `);
});


app.get('/contact', (req, res) => {
  res.send('Contact us: email@example.com');
});


app.get('/calc/:op/:num1/:num2', (req, res) => {
  const { op, num1, num2 } = req.params;

  const n1 = Number(num1);
  const n2 = Number(num2);

  let result;

  if (op === 'add') {
    result = n1 + n2;
  } else if (op === 'minus') {
    result = n1 - n2;
  } else if (op === 'multi') {
    result = n1 * n2;
  } else {
    return res.send('Unknown Operation');
  }

  res.send(`Result: ${result}`);
});


app.get('/products', (req, res) => {
  const { maxPrice } = req.query;

  if (maxPrice) {
    const filtered = products.filter(p => p.price < Number(maxPrice));
    return res.json(filtered);
  }

  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).send('Product not found');
  }

  res.json(product);
});

app.use((req, res) => {
  res.status(404).send('NOT FOUND 404');
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
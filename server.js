
const express = require('express');
const cors = require('cors');
const items = require('./data/items');

const app = express();
app.use(cors());

let index = 0;

app.get('/item', (req, res) => {
  res.json({ index, item: items[index], total: items.length });
});

app.get('/item/next', (req, res) => {
  index = (index + 1) % items.length;
  res.json({ index, item: items[index], total: items.length });
});

app.get('/item/prev', (req, res) => {
  index = (index - 1 + items.length) % items.length;
  res.json({ index, item: items[index], total: items.length });
});

app.get('/item/:id', (req, res) => {
  const id = parseInt(req.params.id);
  if (id < 0 || id >= items.length) {
    return res.status(404).json({ error: 'Item not found' });
  }
  index = id;
  res.json({ index, item: items[index], total: items.length });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

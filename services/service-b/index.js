const express = require('express');
const app = express();
const port = process.env.PORT || 3002;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    service: 'service-b',
    status: 'ok',
    message: 'Hello from Dummy Service B'
  });
});

app.get('/health', (req, res) => {
  res.json({
    service: 'service-b',
    healthy: true
  });
});

app.post('/reverse', (req, res) => {
  const payload = req.body;
  res.json({
    service: 'service-b',
    original: payload,
    reversed: JSON.stringify(payload).split('').reverse().join('')
  });
});

app.listen(port, () => {
  console.log(`Dummy Service B listening on port ${port}`);
});

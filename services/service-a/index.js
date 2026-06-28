const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    service: 'service-a',
    status: 'ok',
    message: 'Hello from Dummy Service A'
  });
});

app.get('/health', (req, res) => {
  res.json({
    service: 'service-a',
    healthy: true
  });
});

app.post('/echo', (req, res) => {
  res.json({
    service: 'service-a',
    received: req.body,
    headers: req.headers
  });
});

app.listen(port, () => {
  console.log(`Dummy Service A listening on port ${port}`);
});

const express = require('express');
const app = express();
const port = process.env.PORT || 3001;
const instance = process.env.INSTANCE_NAME || require('os').hostname();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    service: 'service-a',
    instance,
    status: 'ok',
    message: 'Hello from Dummy Service A'
  });
});

app.get('/health', (req, res) => {
  res.json({
    service: 'service-a',
    instance,
    healthy: true
  });
});

app.post('/echo', (req, res) => {
  res.json({
    service: 'service-a',
    instance,
    received: req.body,
    headers: req.headers
  });
});

app.listen(port, () => {
  console.log(`Dummy Service A listening on port ${port}`);
});

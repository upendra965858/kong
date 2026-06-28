# Kong Practice Dummy Microservices

This workspace includes two simple dummy HTTP microservices you can register with Kong:

- `services/service-a` on port `3001`
- `services/service-b` on port `3002`

## Start services

From the workspace root:

```bash
cd services/service-a
npm install
npm start
```

In a second terminal:

```bash
cd services/service-b
npm install
npm start
```

## Endpoints

### Service A
- `GET /` -> JSON hello
- `GET /health` -> health status
- `POST /echo` -> returns request payload and headers

### Service B
- `GET /` -> JSON hello
- `GET /health` -> health status
- `POST /reverse` -> returns reversed JSON payload string

## Kong Example

Configure Kong routes/upstreams for:

- `http://localhost:3001`
- `http://localhost:3002`

Then send requests through Kong to verify routing and plugin behavior.

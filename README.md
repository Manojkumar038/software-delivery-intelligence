# Policy Rating Engine

Express.js service for premium calculation, discount eligibility, policy validation, rating configuration, REST APIs, and policy reporting.

## Requirements
- Node.js 18+
- npm 9+

## Setup
```bash
npm install
cp .env.example .env
npm test
npm start
```

## API
- `GET /health`
- `GET /api/v1/config`
- `POST /api/v1/policies/validate`
- `POST /api/v1/ratings/quote`
- `POST /api/v1/reports/policies`

Example quote:
```bash
curl -X POST http://localhost:3000/api/v1/ratings/quote \\
  -H 'Content-Type: application/json' \\
  -d '{"policyId":"POL-100","policyType":"AUTO","coverageAmount":25000,"termMonths":12,"riskTier":"STANDARD","requestedDiscountPercent":5}'
```

## Configuration
`PORT`, `DEFAULT_CURRENCY`, `MAX_DISCOUNT_PERCENT`, and `RATING_VERSION` are read from environment variables. Invalid configuration prevents startup.

## Tests
`npm test` runs unit and integration tests with Jest and Supertest.

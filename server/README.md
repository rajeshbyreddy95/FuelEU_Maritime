# FuelEU Maritime Backend

Complete production-ready backend implementation for the FuelEU Maritime compliance system, built with Node.js, TypeScript, and PostgreSQL following Hexagonal Architecture (Ports & Adapters) pattern.

## Architecture

```
src/
├── core/                    # Domain Layer (independent of frameworks)
│   ├── domain/              # Business entities
│   ├── application/         # Use cases (business logic)
│   └── ports/               # Repository interfaces (contracts)
├── adapters/                # Adapter Layer (framework-specific)
│   ├── inbound/http/        # HTTP controllers and routes
│   └── outbound/postgres/   # PostgreSQL repositories
├── infrastructure/          # Infrastructure Layer
│   ├── db/                  # Database configuration
│   ├── di/                  # Dependency injection
│   └── server/              # Express app setup
└── shared/                  # Shared utilities
    ├── constants.ts         # Regulatory constants
    ├── errors.ts            # Custom error classes
    └── utils.ts             # Helper functions
```

## Features

### 1. Routes Module
- **GET /api/routes** - Retrieve all routes
- **POST /api/routes/:routeId/baseline** - Set baseline route for comparison
- **GET /api/routes/comparison** - Compare all routes vs baseline with % difference and compliance status

### 2. Compliance Module
- **POST /api/compliance/cb** - Compute compliance balance (CB)
- **GET /api/compliance/adjusted-cb** - Get CB with banked credits applied

### 3. Banking Module
- **POST /api/banking/surplus** - Bank positive CB for future use
- **POST /api/banking/apply** - Apply banked credits to deficit

### 4. Pooling Module
- **POST /api/pools** - Create pool with greedy allocation algorithm
  - Validates sum(CB) ≥ 0
  - Deficit ships cannot exit worse
  - Surplus ships cannot exit negative
  - Greedy: sort by CB desc, allocate surplus to deficits

## Setup & Installation

### Prerequisites
- Node.js 18+ (LTS)
- PostgreSQL 13+
- npm or yarn

### Installation

```bash
cd server
npm install
```

### Configuration

Create `.env` file:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=fueleu_maritime
DB_USER=postgres
DB_PASSWORD=your_password
PORT=5000
```

### Initialize Database

```bash
npm run dev
```

The server will automatically:
1. Run all migrations from `migrations/` folder
2. Seed initial data (30 routes, compliance records, banking entries)
3. Start the Express server on port 5000

## Running the Server

**Development mode** (with ts-node and hot-reload):
```bash
npm run dev
```

**Production mode** (pre-compiled):
```bash
npm run build
npm start
```

## Testing

Run all tests:
```bash
npm test
```

Run specific test file:
```bash
npm test -- utils.test.ts
```

Run with coverage:
```bash
npm test -- --coverage
```

## API Endpoints

### Health Check
```bash
GET /health
```

### Routes API

**Get all routes**
```bash
GET /api/routes
```

Response:
```json
{
  "data": [
    {
      "id": 1,
      "routeId": "ROUTE_001",
      "vesselType": "Panamax",
      "fuelType": "HFO",
      "year": 2024,
      "ghgIntensity": 85.2,
      "fuelConsumption": 15000,
      "distance": 3500,
      "totalEmissions": 1278000,
      "isBaseline": true
    }
  ],
  "success": true
}
```

**Set baseline route**
```bash
POST /api/routes/:routeId/baseline
```

**Compare routes vs baseline**
```bash
GET /api/routes/comparison
```

Response:
```json
{
  "data": [
    {
      "routeId": "ROUTE_002",
      "vesselType": "Panamax",
      "fuelType": "HFO",
      "baselineIntensity": 85.2,
      "comparisonIntensity": 92.5,
      "percentDiff": 8.55,
      "compliant": false
    }
  ],
  "success": true
}
```

### Compliance API

**Compute compliance balance**
```bash
POST /api/compliance/cb
Content-Type: application/json

{
  "shipId": "SHIP001",
  "year": 2024,
  "routeId": "ROUTE_001"
}
```

Formula: `CB = (89.3368 - ghgIntensity) × fuelConsumption / 1000`

**Get adjusted CB (with banking)**
```bash
GET /api/compliance/adjusted-cb?shipId=SHIP001&year=2024
```

### Banking API

**Bank surplus CB**
```bash
POST /api/banking/surplus
Content-Type: application/json

{
  "shipId": "SHIP001",
  "year": 2024,
  "amount": 50.5
}
```

**Apply banked credits**
```bash
POST /api/banking/apply
Content-Type: application/json

{
  "shipId": "SHIP001",
  "year": 2024,
  "amount": 25.0
}
```

### Pooling API

**Create pool**
```bash
POST /api/pools
Content-Type: application/json

{
  "year": 2024,
  "members": [
    { "shipId": "SHIP001", "cbBefore": -50 },
    { "shipId": "SHIP002", "cbBefore": 100 },
    { "shipId": "SHIP003", "cbBefore": -25 }
  ]
}
```

Response:
```json
{
  "data": {
    "poolId": 1,
    "members": [
      { "shipId": "SHIP001", "cbBefore": -50, "cbAfter": 25 },
      { "shipId": "SHIP002", "cbBefore": 100, "cbAfter": 25 },
      { "shipId": "SHIP003", "cbBefore": -25, "cbAfter": 0 }
    ]
  },
  "success": true
}
```

## Data Models

### Routes Table
- `id` - Primary key
- `route_id` - Unique route identifier
- `vessel_type` - Type of vessel (Panamax, Handysize, Suezmax, etc.)
- `fuel_type` - Fuel type (HFO, MGO, LSFO, LNG)
- `year` - Reporting year
- `ghg_intensity` - GHG intensity in gCO₂e/MJ
- `fuel_consumption` - Fuel consumption in kW/day
- `distance` - Distance in nautical miles
- `total_emissions` - Total emissions in gCO₂e
- `is_baseline` - Flag for baseline route

### Ship Compliance Table
- `id` - Primary key
- `ship_id` - Ship identifier
- `year` - Reporting year
- `cb_gco2eq` - Compliance balance in gCO₂e

### Bank Entries Table
- `id` - Primary key
- `ship_id` - Ship identifier
- `year` - Reporting year
- `amount_gco2eq` - Banked amount in gCO₂e

### Pools Table
- `id` - Primary key
- `year` - Pool year
- `created_at` - Creation timestamp

### Pool Members Table
- `id` - Primary key
- `pool_id` - Foreign key to pools
- `ship_id` - Ship identifier
- `cb_before` - CB before pooling
- `cb_after` - CB after allocation

## Regulatory Reference

**EU 2023/1805 Compliance:**
- Target intensity: **89.3368 gCO₂e/MJ**
- Energy conversion: **41000 MJ/tonne**
- Banking rules: Only positive CB can be banked
- Pooling: Greedy algorithm with deficit/surplus optimization

## Error Handling

All errors return standardized response:
```json
{
  "error": "Error message describing what went wrong",
  "success": false
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

## Performance Optimization

- Database connection pooling with pg library
- Indexed columns on frequently queried fields
- Repository pattern for clean data access
- Use-case pattern for business logic separation

## Dependency Injection

Uses Inversify for IoC container management:
- All dependencies are registered in `src/infrastructure/di/container.ts`
- Controllers, use-cases, and repositories are automatically wired
- Easy to mock for testing

## Development Workflow

1. **Adding a new endpoint:**
   - Create use-case in `src/core/application/`
   - Create controller in `src/adapters/inbound/http/controllers/`
   - Create route handler in `src/adapters/inbound/http/routes/`
   - Register in DI container
   - Add tests in `src/__tests__/`

2. **Adding a new repository:**
   - Define port interface in `src/core/ports/`
   - Implement repository in `src/adapters/outbound/postgres/`
   - Register in DI container

3. **Database changes:**
   - Add SQL migration in `migrations/` folder
   - Update TypeScript types in domain entities
   - Update migrations.ts if needed

## Future Enhancements

- [ ] Advanced filtering and pagination for routes
- [ ] Batch operations for compliance records
- [ ] Historical data tracking and reporting
- [ ] Real-time monitoring dashboard
- [ ] Multi-year pooling strategies
- [ ] Automated compliance alerts
- [ ] Export to standard formats (CSV, XML)

## License

ISC

## Support

For issues or questions, please refer to the main project README.

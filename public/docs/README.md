# NovaAuth Documentation

## Installation

To install NovaAuth on your local machine:

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/novaauth.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Demo Credentials

You can use the following credentials to log in to the demo dashboard:

- **Admin User**: `admin@novaauth.com` / `password123`
- **Demo User**: `demo@novaauth.com` / `demo123`

## API Usage

See the [Postman Collection](postman-collection.json) for a full list of API endpoints.

### Quick Start (cURL)

```bash
curl -X POST "https://api.novaauth.com/v1/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@novaauth.com","password":"password123"}'
```

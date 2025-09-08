 Shopping List API

A REST API for managing shopping list items built with Node.js, TypeScript, and Express.

 Features

- Add new shopping items
- View all items
- View individual items by ID
- Update existing items
- Delete items

 Prerequisites

- Node.js (v16 or higher)
- npm

 Installation

1. Navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

 Running the Application

 Development Mode
```bash
npm run dev
```

 Production Mode
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

 API Endpoints

 Base URL
```
http://localhost:3000
```

 Shopping Items

 Create a new item
- **POST** `/items`
- **Body** (JSON):
  ```json
  {
    "name": "Milk",
    "quantity": "2 gallons",
    "purchased": false
  }
  ```
- **Response**: `201 Created`
  ```json
  {
    "success": true,
    "data": {
      "id": "uuid-here",
      "name": "Milk",
      "quantity": "2 gallons",
      "purchased": false
    }
  }
  ```

 Get all items
- **GET** `/items`
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "uuid-here",
        "name": "Milk",
        "quantity": "2 gallons",
        "purchased": false
      }
    ]
  }
  ```

 Get a single item
- **GET** `/items/:id`
- **Response**: `200 OK` (success) or `404 Not Found`
  ```json
  {
    "success": true,
    "data": {
      "id": "uuid-here",
      "name": "Milk",
      "quantity": "2 gallons",
      "purchased": false
    }
  }
  ```

 Update an item
- **PUT** `/items/:id`
- **Body** (JSON) - at least one field required:
  ```json
  {
    "name": "Updated Milk",
    "purchased": true
  }
  ```
- **Response**: `200 OK` (success) or `404 Not Found`
  ```json
  {
    "success": true,
    "data": {
      "id": "uuid-here",
      "name": "Updated Milk",
      "quantity": "2 gallons",
      "purchased": true
    }
  }
  ```

 Delete an item
- **DELETE** `/items/:id`
- **Response**: `204 No Content` (success) or `404 Not Found`

 Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "error": {
    "code": 400,
    "message": "name is required"
  }
}
```

 Common Error Codes
- `400 Bad Request` - Invalid input data
- `404 Not Found` - Item not found
- `500 Internal Server Error` - Server error

 Data Model

 Item
```typescript
{
  id: string;
  name: string;
  quantity?: string;
  purchased: boolean;
}
```

 Testing with Postman

1. Import the collection or create requests manually
2. Set the base URL to `http://localhost:3000`
3. Test the following flow:
   1. Create an item (POST `/items`)
   2. Get all items (GET `/items`)
   3. Get specific item (GET `/items/:id`)
   4. Update item (PUT `/items/:id`)
   5. Delete item (DELETE `/items/:id`)

 Project Structure

```
src/
├── models/
│   └── item.ts
├── routes/
│   └── items.ts
└── server.ts
```
 Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run dev:watch` - Start development server with file watching

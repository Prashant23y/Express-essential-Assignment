# Todo Application (Express.js)

## Setup

npm install
node index.js

## Endpoints

GET /todos  
POST /todos  
GET /todos/search?q=word  
PUT /todos/:id  
DELETE /todos/:id

## Example POST Body

{
"title": "Buy groceries",
"completed": false
}

## Features

- JSON file as database
- Partial & case-insensitive search
- Proper error handling
- 404 for undefined routes

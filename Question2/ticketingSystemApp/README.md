# Ticketing System (Express.js + MVC)

## Overview

Simple ticketing system using `db.json` as storage. Implemented with MVC structure and includes a middleware to validate ticket creation payload.

## Install

1. Open vs code create a folder todo-app
2. Run `npm install` to install all dependencies

## Run

`node server.js`

Server runs at `http://localhost:3000` by default.

## Endpoints

### Create ticket

`POST /tickets`
Body (required):

```json
{
  "title": "Login Issue",
  "description": "Unable to login",
  "priority": "high",
  "user": "John Doe"
}
```

# 🦁 Zoo Project – Full Stack Web Application

A full-stack zoo management system built with **Angular** (client) and **ASP.NET Core Web API** (server).

## Features

### Visitors
- Visitor registration and login
- Visitor validation by ID and email
- Personal area for each visitor

### Tickets
- Order tickets for adults and children
- Automatic price calculation
- View, update, and delete orders
- Updates allowed for future dates only

### Animals
- Animals gallery
- Click an animal to view its details

## Tech Stack

**Client:** Angular, TypeScript, Forms, Routing, Services (HttpClient)

**Server:** ASP.NET Core Web API, C#

> **Note:** the server uses an in-memory data store (`DataBase.cs`) instead of a real database, so data resets whenever the server restarts. Replacing it with a real database (e.g. SQL Server with Entity Framework) is a natural next step.

## Project Structure

```
├── client/   # Angular app
└── server/   # ASP.NET Core Web API (myServer.sln)
```

## Getting Started

### Prerequisites
- Node.js and Angular CLI
- .NET SDK

### 1. Run the server
```bash
dotnet dev-certs https --trust   # one-time: trust the local HTTPS certificate
cd server/webApi
dotnet run
```
The API listens on `https://localhost:7293` (the address the client calls). Swagger opens automatically for testing the endpoints.

### 2. Run the client
In a second terminal:
```bash
cd client
npm install
ng serve
```
The app runs at `http://localhost:4200`.


### 1. Run the server
```bash
cd server/webApi
dotnet run
```
The console prints the URL the API is listening on.

### 2. Run the client
In a second terminal:
```bash
cd client
npm install
ng serve
```
The app runs at `http://localhost:4200`.
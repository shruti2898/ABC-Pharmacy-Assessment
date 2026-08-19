# ABC Pharmacy Portal

A pharmacy medicine management portal with an Angular frontend and an ASP.NET Core Web API backend.

<img width="1911" height="910" alt="image" src="https://github.com/user-attachments/assets/c79cde7f-3ff5-4ff4-9cda-eace30f8834b" />


## Project Structure

- `ClientApp/` - Angular 22 client application
- `PharmacyPortal/` - ASP.NET Core .NET 10 API
- `PharmacyPortal/Data/medicines.json` - local medicine data store

## Prerequisites

- Node.js and npm
- .NET 10 SDK

## Run Locally

Start the API in one terminal:

```powershell
cd PharmacyPortal
dotnet run
```

The API is available at:

- HTTPS: `https://localhost:7014`
- HTTP: `http://localhost:5157`

Start the Angular client in a second terminal:

```powershell
cd ClientApp
npm install
npm start
```

Open `http://localhost:4200` in a browser.

The client is configured to use `https://localhost:7014/api/medicines`. If the local HTTPS certificate is not trusted, run:

```powershell
dotnet dev-certs https --trust
```

## API Endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/medicines?pageIndex=0&pageSize=10&searchText=` | List and search medicines |
| `GET` | `/api/medicines/{id}` | Get medicine details |
| `POST` | `/api/medicines/add` | Add a medicine |
| `PUT` | `/api/medicines/{id}` | Update a medicine |
| `DELETE` | `/api/medicines/{id}` | Delete a medicine |

## Build and Test

Angular:

```powershell
cd ClientApp
npm run build
npm test
```

API:

```powershell
cd PharmacyPortal
dotnet build
```

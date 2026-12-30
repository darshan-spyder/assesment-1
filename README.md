# Todo Management App

React frontend + ASP.NET Core 8 Web API + MS SQL Server.

```
TodoApi/       .NET 8 Web API (EF Core, SQL Server)
todo-client/   React app (Vite)
```

## Features

- Loads todos from the API on page load, with a loading indicator and an error message + retry if the API is down
- Client side pagination, 10 per page (previous / next / jump to page, "Page X of Y")
- Search by title, case-insensitive, debounced by 500ms. Pagination works on the filtered list
- Create todo with validation (title required). The row shows up instantly with a temporary id and gets replaced with the saved record once the POST returns
- Edit todo: Edit button fills the form, PUT on save, table updates without a page reload
- Delete with a confirm dialog. If the last item of the last page is deleted it moves back a page

## Requirements

- .NET 8 SDK
- Node.js 18+
- SQL Server (LocalDB, Express or Developer edition)

## Running it

### 1. API

```bash
cd TodoApi
dotnet run --launch-profile http
```

The API runs on `http://localhost:5132`. Swagger is at `http://localhost:5132/swagger`.

On startup it applies the EF Core migrations, so the `TodoDb` database and the `Todos` table get created automatically along with 32 sample todos. No manual SQL scripts needed.

The connection string is in `TodoApi/appsettings.json` and points to LocalDB by default:

```
Server=(localdb)\MSSQLLocalDB;Database=TodoDb;Trusted_Connection=True;TrustServerCertificate=True;
```

For SQL Server Express change the server to `.\SQLEXPRESS`, or for a full instance use `localhost`.

### 2. React app

```bash
cd todo-client
npm install
npm run dev
```

Open `http://localhost:5173`.

The API url defaults to `http://localhost:5132`. To change it, copy `.env.example` to `.env` and set `VITE_API_URL`. If the React app runs on a different port, add that origin to `AllowedOrigins` in `appsettings.json` (CORS).

## API

| Method | Url           | Body                                              | Response             |
|--------|---------------|---------------------------------------------------|----------------------|
| GET    | `/todos`      |                                                   | 200, list of todos   |
| POST   | `/todos`      | `{ "title", "completed", "userId" }`              | 201, created todo    |
| PUT    | `/todos/{id}` | `{ "id", "title", "completed", "userId" }`        | 200, updated todo    |
| DELETE | `/todos/{id}` |                                                   | 204                  |

Validation errors return 400, missing ids return 404. `TodoApi/TodoApi.http` has sample requests that can be run from VS / VS Code.

## Database

Single table created by the `InitialCreate` migration:

```sql
CREATE TABLE Todos (
    Id        INT IDENTITY(1,1) PRIMARY KEY,
    Title     NVARCHAR(200) NOT NULL,
    Completed BIT NOT NULL,
    UserId    INT NOT NULL
);
```

To recreate the db from scratch:

```bash
dotnet tool install --global dotnet-ef
cd TodoApi
dotnet ef database drop
dotnet ef database update
```

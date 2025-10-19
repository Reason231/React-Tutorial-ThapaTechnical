## TanStack Query Dev Tool
- Instead of seeing the api data in the console.log(), we are going to use this tool
- Download Link => https://tanstack.com/query/v5/docs/framework/react/devtools
- Installation code => npm i @tanstack/react-query-devtools

## Go to App.jsx
- Go to app.jsx to import the dev tool
- Run the app, and you can see one icon in the right bottom and click it.
- While opening the icon, go to this link to fetch the data=> http://localhost:5173/rq

## useQuery vs useMutations
- useQuery => Fetches and reads data (GET requests) from an API and automatically catches the result.
- useMutations => Used for creating, updating or deleting the data (POST,PUT,DELETE requests) and allows triggering manual side effects.
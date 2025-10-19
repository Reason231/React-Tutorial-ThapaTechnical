import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MainLayout } from "./components/Layout/MainLayout";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"; // Tut 109

import { Home } from "./pages/Home";
import { FetchOldMethod } from "./pages/FetchOldMethod";
import { FetchNewMethod } from "./pages/FetchNewMethod";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FetchIndv } from "./components/UI/FetchIndv";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/trad",
        element: <FetchOldMethod />,
      },
      {
        path: "/rq",
        element: <FetchNewMethod />,
      },
      // Day 113 => Dynamic Routing
      {
        path:"/rq/:id",
        element:<FetchIndv />
      }
    ],
  },
]);

const App = () => {
  // instance created for
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Tut 109 */}
       <ReactQueryDevtools initialIsOpen={false} />
      <RouterProvider router={router}></RouterProvider>

      
    </QueryClientProvider>
  );
};

export default App;

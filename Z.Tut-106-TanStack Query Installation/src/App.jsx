import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { MainLayout } from "./components/Layout/MainLayout"
import { Home } from "./pages/Home"
import { FetchOldMethod } from "./pages/FetchOldMethod"
import { FetchNewMethod } from "./pages/FetchNewMethod"

const router=createBrowserRouter([
  {
    path:"/",
    element:<MainLayout />,
    children:[
      {
        path:"/",
        element:<Home />
      },
      {
        path:"/trad",
        element:<FetchOldMethod />
      },
      {
        path:'/rq',
        element:<FetchNewMethod />
      }
    ]
  }
])

const App=()=>{
 return <RouterProvider router={router}>

  </RouterProvider>
 
}

export default App
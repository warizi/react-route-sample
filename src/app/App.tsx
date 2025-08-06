
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { RouterProvider } from "react-router-dom";
import { DefaultRouter } from "./routes";

const queryClient = new QueryClient();
function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={DefaultRouter} />
    </QueryClientProvider>
  )
}

export default App

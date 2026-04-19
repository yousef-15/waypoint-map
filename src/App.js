import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Component/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

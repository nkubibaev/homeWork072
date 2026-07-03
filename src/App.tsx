import { Route, Routes, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import AdminLayout from "./components/AdminLayout/AdminLayout";
import DishesPage from "./pages/admin/DishesPage/DishesPage";
import OrdersPage from "./pages/admin/OrdersPage/OrdersPage";

const App = () => {
   return (
       <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/admin" element={<AdminLayout />}>
             <Route index element={<Navigate to="/admin/dishes" />} />
             <Route path="dishes" element={<DishesPage />} />
             <Route path="orders" element={<OrdersPage />} />
          </Route>
       </Routes>
   );
};

export default App;
import { Route, Routes, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import AdminLayout from "./components/AdminLayout/AdminLayout";
import DishesPage from "./pages/admin/DishesPage/DishesPage";
import OrdersPage from "./pages/admin/OrdersPage/OrdersPage";
import DishFormPage from "./pages/admin/DishFormPage/DishFormPage.tsx";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage.tsx";

const App = () => {
   return (
       <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dishes" />} />
              <Route path="dishes" element={<DishesPage />} />
              <Route path="dishes/new" element={<DishFormPage />} />
              <Route path="dishes/:id/edit" element={<DishFormPage isEdit />} />
              <Route path="orders" element={<OrdersPage />} />
          </Route>

           <Route path="*" element={<NotFoundPage />} />
       </Routes>
   );
};

export default App;
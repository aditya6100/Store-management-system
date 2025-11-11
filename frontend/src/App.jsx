import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';
import Dashboard from './pages/Dashboard';
import ProductsList from './pages/ProductsList';
import AddEditProduct from './pages/AddEditProduct';
import UsersList from './pages/UsersList';
import OrdersList from './pages/OrdersList';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import CartScreen from './pages/CartScreen';
import ShippingScreen from './pages/ShippingScreen';
import PaymentScreen from './pages/PaymentScreen';
import PlaceOrderScreen from './pages/PlaceOrderScreen';
import OrderScreen from './pages/OrderScreen';
import MyOrders from './pages/MyOrders';
import Profile from './pages/Profile';
import { Box } from '@mui/material';

import Analytics from './pages/Analytics';
import StockAlerts from './pages/StockAlerts';
import CategoriesList from './pages/CategoriesList';
import SuppliersList from './pages/SuppliersList';

function App() {
  return (
    <Router>
      <Box sx={{ display: 'flex' }}>
        <Sidebar />
        <Box component="main" sx={{ flexGrow: 1, p: 3, mt: '64px' }}>
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartScreen />} />

            {/* Private Routes */}
            <Route path="" element={<PrivateRoute />}>
              <Route path="/" element={<ProductsList />} />
              <Route path="/products" element={<ProductsList />} />
              <Route path="/orders" element={<OrdersList />} />
              <Route path="/shipping" element={<ShippingScreen />} />
              <Route path="/payment" element={<PaymentScreen />} />
              <Route path="/placeorder" element={<PlaceOrderScreen />} />
              <Route path="/order/:id" element={<OrderScreen />} />
              <Route path="/my-orders" element={<MyOrders />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            {/* Admin Routes */}
            <Route path="" element={<AdminRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/products/add" element={<AddEditProduct />} />
              <Route path="/products/edit/:id" element={<AddEditProduct />} />
              <Route path="/users" element={<UsersList />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/stock-alerts" element={<StockAlerts />} />
              <Route path="/categories" element={<CategoriesList />} />
              <Route path="/suppliers" element={<SuppliersList />} />
            </Route>
          </Routes>
        </Box>
      </Box>
    </Router>
  );
}

export default App;

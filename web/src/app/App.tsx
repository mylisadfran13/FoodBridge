import { Routes, Route } from 'react-router-dom';
import Layout from '../shared/ui/Layout';
import HomePage from '../pages/HomePage';
import CatalogPage from '../pages/CatalogPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ListingPage from '../pages/ListingPage';
import ListingFormPage from '../pages/ListingFormPage';
import MyListingsPage from '../pages/MyListingsPage';
import MyRequestsPage from '../pages/MyRequestsPage';
import { ProtectedRoute } from './routing/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="listings/:id" element={<ListingPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="listings/new" element={<ListingFormPage />} />
          <Route path="listings/:id/edit" element={<ListingFormPage />} />
          <Route path="my-listings" element={<MyListingsPage />} />
          <Route path="my-requests" element={<MyRequestsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
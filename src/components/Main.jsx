import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Trending from './Trending';
import Category from './Category';
import Cart from './Cart';
import Details from './Details';
import NotFound from './NotFound';

export default function Main() {
  return (
    <Routes>
      <Route path="/" element={<Trending />} />
      <Route path="/trending" element={<Navigate to="/" replace />} />
      <Route path="/category/:category" element={<Category />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/details/:category/:stockId" element={<Details />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

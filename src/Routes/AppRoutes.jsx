import React, { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

// Lazy load all components
const AdminLayout = lazy(() => import('../AdminLayout'));
const AddBlogs = lazy(() => import('../pages/AddBlogs'));
const Dashboard = lazy(() => import('../pages/DashBoard'));
const AddCategory = lazy(() => import('../pages/AddCategory'));
const Reporters = lazy(() => import('../pages/Reporters'));
const AddNews = lazy(() => import('../pages/AddNews'));
const SignUp = lazy(() => import('../pages/SignUp'));
const Protectors = lazy(() => import('../protected/Protectors'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div className="text-center text-xl p-10">Loading...</div>}>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        {/* Protected Routes */}
        <Route element={<Protectors />}>
          <Route path="/" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/reporters" element={<Reporters />} />
            <Route path="/addcategory" element={<AddCategory />} />
            <Route path="/addnews" element={<AddNews />} />
            <Route path="/addblogs" element={<AddBlogs />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;

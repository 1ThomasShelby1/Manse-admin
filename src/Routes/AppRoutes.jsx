import React, { lazy, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';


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

            {/* FIX */}
            <Route path="/addnews" element={<Navigate to="/addnews/manage" replace />} />

            <Route path="/addnews/add" element={<AddNews type="add" />} />
            <Route path="/addnews/manage" element={<AddNews type="manage" />} />
            <Route path="/addblogs" element={<Navigate to="/addblogs/all" replace />} />

            <Route path="/addblogs/all" element={<AddBlogs type="all" />} />
            <Route path="/addblogs/pending" element={<AddBlogs type="pending" />} />
            <Route path="/addblogs/solved" element={<AddBlogs type="solved" />} />
            <Route path="/addblogs/new" element={<AddBlogs type="new" />} />

          </Route>
        </Route>

      </Routes>
    </Suspense>
  );
};

export default AppRoutes;

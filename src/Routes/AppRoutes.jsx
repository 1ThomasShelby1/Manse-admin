import React, { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import SendNotification from '../components/SendNotification';

// Lazy load all components
const AdminLayout = lazy(() => import('../AdminLayout'));
const AddBlogs = lazy(() => import('../pages/AddBlogs'));
const AllSubjects = lazy(() => import('../pages/AllSubjects'));
const NewsRequest = lazy(() => import('../pages/NewsRequest'));
const Dashboard = lazy(() => import('../pages/DashBoard'));
const ManagerUser = lazy(() => import('../pages/ManagerUser'));
const AddCategory = lazy(() => import('../pages/AddCategory'));
// const MainHeadlines = lazy(() => import('../pages/MainHeadlines'));
const Reporters = lazy(() => import('../pages/Reporters'));
const AddNews = lazy(() => import('../pages/AddNews'));
const SignUp = lazy(() => import('../pages/SignUp'));
const Protectors = lazy(() => import('../protected/Protectors'));
const Categories = lazy(() => import('../pages/Categories'));
const BlogRequest = lazy(() => import('../pages/Blogrequest'));
const AddEpaper = lazy(() => import('../pages/AddEpaper'));
const LastestNews = lazy(() => import('../pages/LastestNews'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div className="text-center text-xl p-10">Loading...</div>}>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        {/* Protected Routes */}
        <Route element={<Protectors />}>
          <Route path="/" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/manageusers" element={<ManagerUser />} />
            <Route path="/reporters" element={<Reporters />} />
            <Route path="/addcategory" element={<AddCategory />} />
            <Route path="/category/:id" element={<Categories />} />
            {/* <Route path="/mainheadlines" element={<MainHeadlines />} /> */}
            <Route path="/addnews" element={<AddNews />} />
            <Route path="/send-notification" element={<SendNotification />} />
            <Route path="/addblogs" element={<AddBlogs />} />
            <Route path="/blogrequest" element={<BlogRequest />} />
            <Route path="/allsubjects" element={<AllSubjects />} />
            <Route path="/newsrequest" element={<NewsRequest />} />
            <Route path="/addepaper" element={<AddEpaper />} />
            <Route path="/latestnews" element={<LastestNews />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;

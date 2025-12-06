import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Home from "../pages/Home/Home";
import AllIssues from "../pages/AllIssues/AllIssues";
import IssueDetails from "../pages/IssueDetails/IssueDetails";
import Login from "../pages/Auth/Login";
import Signup from "../pages/Auth/Signup";
import NotFound from "../pages/NotFound/NotFound";
import Pricing from "../pages/Pricing/Pricing";
import About from "../pages/About/About";
import { PrivateRoute } from "../components/PrivateRoute";
import DashboardHome from "../pages/Dashboard/DashboardHome";
import MyIssues from "../pages/Dashboard/Citizen/MyIssues";
import CreateIssue from "../pages/Dashboard/Citizen/CreateIssue";
import AssignedIssues from "../pages/Dashboard/Staff/AssignedIssues";
import ManageIssues from "../pages/Dashboard/Admin/ManageIssues";
import StatusUpdates from "../pages/Dashboard/Staff/StatusUpdates";
import StaffList from "../pages/Dashboard/Admin/StaffList";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/all-issues", element: <AllIssues /> },
      { path: "/pricing", element: <Pricing /> },
      { path: "/about", element: <About /> },
      {
        element: <PrivateRoute />,
        children: [{ path: "/issue/:id", element: <IssueDetails /> }],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: "/dashboard", element: <DashboardHome /> },
          { path: "/dashboard/create", element: <CreateIssue /> },
          { path: "/dashboard/my-issues", element: <MyIssues /> },
          { path: "/dashboard/assigned", element: <AssignedIssues /> },
          { path: "/dashboard/manage-issues", element: <ManageIssues /> },
          { path: "/dashboard/status", element: <StatusUpdates /> },
          { path: "/dashboard/staff", element: <StaffList /> },
        ],
      },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
]);

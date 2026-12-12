import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";
import RoleRoute from "../components/RoleRoute";

const Signup = lazy(() => import("../pages/auth/Signup"));
const VerifyOTP = lazy(() => import("../pages/auth/VerifyOTP"));
const VerifyEmail = lazy(() => import("../pages/auth/VerifyEmail"));
const Login = lazy(() => import("../pages/auth/Login"));
const Home = lazy(() => import("../pages/Home"));
const Contact = lazy(() => import("../pages/Contact"));
const JobListPage = lazy(() => import("../pages/JobListPage"));
const JobDetailPage = lazy(() => import("../pages/JobDetailPage"));
const ProfileRouter = lazy(() => import("../pages/ProfileRouter"));
const CompanyDashboard = lazy(() => import("../pages/Company/CompanyDashboard"));
const PostJobPage = lazy(() => import("../pages/Company/PostJobPage"));
const ManageJobsPage = lazy(() => import("../pages/Company/ManageJobsPage"));
const ApplicationsPage = lazy(() => import("../pages/Company/ApplicationsPage"));
const CandidateJobsPage = lazy(
  () => import("../pages/Candidate/CandidateJobsPage")
);
const AppliedJobsPage = lazy(
  () => import("../pages/Candidate/AppliedJobsPage")
);
const SavedJobsPage = lazy(() => import("../pages/Candidate/SavedJobsPage"));
const ApplyJobPage = lazy(() => import("../pages/Candidate/ApplyJobPage"));

function RouteLoadingFallback() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="50vh"
    >
      <CircularProgress />
    </Box>
  );
}

function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/signin" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/joblist" element={<JobListPage />} />
        <Route path="/jobs/:jobId" element={<JobDetailPage />} />
        <Route path="/profile" element={<ProfileRouter />} />
        <Route
          path="/candidate/jobs"
          element={
            <RoleRoute role="Candidate">
              <CandidateJobsPage />
            </RoleRoute>
          }
        />
        <Route
          path="/candidate/applied-jobs"
          element={
            <RoleRoute role="Candidate">
              <AppliedJobsPage />
            </RoleRoute>
          }
        />
        <Route
          path="/candidate/saved-jobs"
          element={
            <RoleRoute role="Candidate">
              <SavedJobsPage />
            </RoleRoute>
          }
        />
        <Route
          path="/apply/:jobId"
          element={
            <RoleRoute role="Candidate">
              <ApplyJobPage />
            </RoleRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RoleRoute role="Company">
              <CompanyDashboard />
            </RoleRoute>
          }
        />
        <Route
          path="/dashboard/post-job"
          element={
            <RoleRoute role="Company">
              <PostJobPage />
            </RoleRoute>
          }
        />
        <Route
          path="/dashboard/manage-jobs"
          element={
            <RoleRoute role="Company">
              <ManageJobsPage />
            </RoleRoute>
          }
        />
        <Route
          path="/dashboard/applications"
          element={
            <RoleRoute role="Company">
              <ApplicationsPage />
            </RoleRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;

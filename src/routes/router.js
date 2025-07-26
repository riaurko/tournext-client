import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import HomePage from "../pages/HomePage";
import AboutUsPage from "../pages/AboutUsPage";
import AuthLayout from "../layouts/AuthLayout";
import LoginPage from "../pages/auth/LoginPage";
import SignUpPage from "../pages/auth/SignUpPage";
import PostTourPage from "../pages/dashboard/PostTourPage";
import ViewToursPage from "../pages/tours/ViewToursPage";
import ViewTourDetailsPage from "../pages/tours/ViewTourDetailsPage";
import ViewStoriesPage from "../pages/stories/ViewStoriesPage";
import DashboardLayout from "../layouts/DashboardLayout";
import MyBookings from "../pages/dashboard/MyBookings";
import TourGuideApplication from "../pages/dashboard/TourGuideApplication";
import PostStory from "../pages/dashboard/PostStory";
import Profile from "../pages/dashboard/Profile";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";

const router = createBrowserRouter([
	{
		path: "/",
		Component: RootLayout,
		children: [
			{
				index: true,
				Component: HomePage,
			},
			{
				path: "/about",
				Component: AboutUsPage,
			},
			{
				path: "/tours",
				Component: ViewToursPage,
			},
			{
				path: "/tours/details/:tour_id",
				Component: ViewTourDetailsPage,
			},
			{
				path: "/stories",
				Component: ViewStoriesPage,
			},
		],
	},
	{
		path: "/",
		Component: AuthLayout,
		children: [
			{
				path: "/auth/login",
				Component: LoginPage,
			},
			{
				path: "/auth/signup",
				Component: SignUpPage,
			},
			{
				path: "/auth/reset-password",
				Component: ResetPasswordPage,
			},
		],
	},
	{
		path: "/",
		Component: DashboardLayout,
		children: [
			{
				path: "/profile",
				Component: Profile,
			},
			{
				path: "/dashboard/tour-guide-application",
				Component: TourGuideApplication,
			},
			{
				path: "/dashboard/tours/post",
				Component: PostTourPage,
			},
			{
				path: "/dashboard/stories/post",
				Component: PostStory,
			},
			{
				path: "/dashboard/my-bookings",
				Component: MyBookings,
			},
		],
	},
]);

export default router;

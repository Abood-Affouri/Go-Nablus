import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Footer from "./component/Footer";
import CarDetails from "./container/CarDetails";
import CarList from "./container/CarList";
import ForgotPassword from "./container/ForgotPassword";
import MyBookings from "./container/MyBookings";
import Login from "./container/loginPage";
import SignUp from "./container/SignUp";
import ContactUs from "./container/ContactUs";

const pages = [
  ["/", "Home"],
  ["/faq", "FAQ"],
  ["/about-us", "About Us"],
  ["/cars", "Car Listing"],
  ["/favorites", "My Favorites"],
  ["/search", "Search for a Car"],
  ["/cars/:id", "Car Details"],
  ["/my-booking", "My Booking"],
  ["/forgot-password", "Forgot Password"],
  ["/booking", "Booking"],
  ["/profile", "User Profile"],
  ["/booking-confirmation", "Booking Confirmation"],
  ["/login", "Login"],
  ["/signup", "Signup"],
  ["/contact-us", "Contact Us"],
];

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">
        هذه الصفحة جاهزة لإضافة التصميم والمحتوى.
      </p>
    </main>
  );
}

// Returns the real page if it is ready, otherwise the placeholder
function getPage(path: string, title: string) {
  if (path === "/cars") return <CarList />;
  if (path === "/cars/:id") return <CarDetails />;
  if (path === "/my-booking") return <MyBookings />;
  if (path === "/forgot-password") return <ForgotPassword />;
  if (path === "/login") return <Login />;
  if (path === "/signup") return <SignUp />;
  if (path === "/contact-us") return <ContactUs />;
  return <PlaceholderPage title={title} />;
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-cream">
        <nav className="flex flex-wrap gap-4 border-b bg-white p-4">
          {pages.map(([path, title]) =>
            path.includes(":") ? null : (
              <Link
                key={path}
                to={path}
                className="text-sm text-blue-700 hover:underline"
              >
                {title}
              </Link>
            ),
          )}
        </nav>

        <div className="flex-1">
          <Routes>
            {pages.map(([path, title]) => (
              <Route key={path} path={path} element={getPage(path, title)} />
            ))}
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

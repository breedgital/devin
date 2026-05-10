import { Outlet } from "react-router";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import RouteLoader from "../components/RouteLoader";

export default function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navigation />
      <RouteLoader />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

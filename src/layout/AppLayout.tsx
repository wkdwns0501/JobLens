import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col app-bg text-slate-100">
      <Header />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-6 py-12 lg:py-14">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}

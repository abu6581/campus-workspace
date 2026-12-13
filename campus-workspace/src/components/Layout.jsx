import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="container flex-1 py-8 md:py-12">
        <Outlet />
      </main>
      <footer className="border-t py-5 text-center text-sm text-muted-foreground">
        Abu Mozahid· International Islamic University Chittagong
      </footer>
    </div>
  );
}

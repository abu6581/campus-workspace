import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

function NavItem({ to, children, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      end={to === "/"}
      className={({ isActive }) =>
        cn(
          "rounded-md px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
        )
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { user, canAccessWorkspace, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  async function handleSignOut() {
    closeMenu();
    await logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-20 border-b bg-card/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="text-lg font-semibold text-primary" onClick={closeMenu}>
          Campus Workspace
        </Link>

        <Button
          variant="outline"
          size="sm"
          className="md:hidden"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </Button>

        <nav
          id="main-nav"
          className={cn(
            "absolute left-0 right-0 top-16 flex-col gap-1 border-b bg-card p-4",
            "md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0",
            menuOpen ? "flex" : "hidden"
          )}
        >
          <NavItem to="/" onClick={closeMenu}>Home</NavItem>

          {canAccessWorkspace ? (
            <>
              <NavItem to="/dashboard" onClick={closeMenu}>Dashboard</NavItem>
              <NavItem to="/notes" onClick={closeMenu}>My Notes</NavItem>
              <div className="mt-3 flex flex-col gap-2 border-t pt-3 md:ml-3 md:mt-0 md:flex-row md:items-center md:border-0 md:border-l md:pl-4 md:pt-0">
                <span className="max-w-[220px] truncate text-sm text-muted-foreground" title={user.email}>
                  {user.email}
                </span>
                <Button variant="outline" size="sm" onClick={handleSignOut}>
                  Sign out
                </Button>
              </div>
            </>
          ) : (
            <>
              <NavItem to="/login" onClick={closeMenu}>Sign in</NavItem>
              <NavItem to="/register" onClick={closeMenu}>Register</NavItem>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

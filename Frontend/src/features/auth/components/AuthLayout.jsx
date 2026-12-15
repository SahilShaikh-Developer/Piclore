import { Outlet } from "react-router";
import { ThemeToggle } from "../../../design-system";
import "../../../design-system/index.scss";
import "../style/form.scss";
import Logo from "../../../design-system/brand/Logo";

const AuthLayout = () => {
  return (
    <div data-ds="" className="ds-auth-layout">
      <div className="ds-ambient-bg" aria-hidden="true" />
      <header className="ds-auth-header">
        <Logo variant="full" size="md" />
        <ThemeToggle />
      </header>
      <main id="main" className="ds-auth-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;

import { Outlet } from "react-router";
import "../../../design-system/index.scss";
import "../style/form.scss";
import Logo from "../../../design-system/brand/Logo";

const AuthLayout = () => {
  return (
    <div data-ds="" data-theme="dark" className="ds-auth-layout">
      <div className="ds-ambient-bg" aria-hidden="true" />
      <main id="main" className="ds-auth-main">
        <div className="ds-auth-stack">
          <Logo variant="full" size="lg" />
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AuthLayout;

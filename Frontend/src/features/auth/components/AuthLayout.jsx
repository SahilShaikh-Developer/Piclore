import { Outlet } from "react-router";
import "../../../design-system/index.scss";
import "../style/form.scss";

const AuthLayout = () => {
  return (
    <div data-ds="" data-theme="dark" className="ds-auth-layout">
      <div className="ds-ambient-bg" aria-hidden="true" />
      <main id="main" className="ds-auth-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;

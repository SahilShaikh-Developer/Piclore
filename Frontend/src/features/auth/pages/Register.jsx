import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Eye, EyeOff, IconButton, TextField } from "../../../design-system";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const { loading, handleRegister } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await handleRegister(username, email, password);
    if (result.success) {
      navigate("/");
    } else {
      setError(result.message);
    }
  };

  return (
    <section className="ds-glass ds-glass--medium ds-auth-card">
      <h1 className="ds-auth-title">Register</h1>
      <form className="ds-auth-form" onSubmit={handleSubmit}>
        <TextField
          label="Username"
          className="ds-auth-field"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          type="text"
          name="username"
          autoComplete="username"
          placeholder="Enter username"
        />
        <TextField
          label="Email"
          className="ds-auth-field"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          type="text"
          name="email"
          autoComplete="email"
          placeholder="Enter email"
        />
        <TextField
          label="Password"
          className="ds-auth-field"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="new-password"
          placeholder="Enter password"
          endAdornment={
            <IconButton
              variant="ghost"
              size="sm"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((visible) => !visible)}
            >
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </IconButton>
          }
        />
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          disabled={loading}
          className="ds-auth-submit"
        >
          {loading ? "Registering..." : "Register"}
        </Button>
      </form>
      {error && (
        <p className="ds-auth-error" aria-live="polite">
          {error}
        </p>
      )}
      <p className="ds-auth-switch">
        Already have an account?{" "}
        <Link className="ds-auth-link" to="/login">
          Login
        </Link>
      </p>
    </section>
  );
};

export default Register;

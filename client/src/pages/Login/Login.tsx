
import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

import api from "../../services/api";
import type { SigninResponse } from "../../types/auth";
import { useFormValidation } from "../../hooks/useFormValidation";

import "./login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const successMessage = (
    location.state as { message?: string } | null
  )?.message;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { errors, isFormValid, handleInputValidation } = useFormValidation([
    "email",
    "password",
  ]);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await api.request<SigninResponse>("/signin", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      login(response.token, response.user);

      navigate("/dashboard");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No se pudo iniciar sesión. Inténtalo nuevamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth">
      <h1 className="auth__title">Inicia sesión</h1>

      {successMessage && (
        <p className="auth__success" role="status">
          {successMessage}
        </p>
      )}

      <form className="auth__form" onSubmit={handleSubmit}>
        <label htmlFor="login-email">Correo electrónico</label>
        <input
          className="auth__input"
          id="login-email"
          type="email"
          name="email"
          autoComplete="email"
          aria-describedby={errors.email ? "login-email-error" : undefined}
          value={email}
          required
          onChange={(event) => {
            setEmail(event.target.value);
            handleInputValidation(event);
          }}
        />

        {errors.email && (
          <p className="auth__error" id="login-email-error">
            {errors.email}
          </p>
        )}

        <label htmlFor="login-password">Contraseña</label>
        <input
          className="auth__input"
          id="login-password"
          type="password"
          name="password"
          autoComplete="current-password"
          aria-describedby={
            errors.password ? "login-password-error" : undefined
          }
          value={password}
          required
          onChange={(event) => {
            setPassword(event.target.value);
            handleInputValidation(event);
          }}
        />

        {errors.password && (
          <p className="auth__error" id="login-password-error">
            {errors.password}
          </p>
        )}

        {errorMessage && (
          <p className="auth__error" role="alert">
            {errorMessage}
          </p>
        )}

        <button
          className="auth__button"
          type="submit"
          disabled={!isFormValid || isSubmitting}
        >
          {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
        </button>
      </form>

      <p className="auth__caption">
        ¿Aún no tienes una cuenta? <Link to="/register">Regístrate aquí</Link>
      </p>
    </main>
  );
}

export default Login;

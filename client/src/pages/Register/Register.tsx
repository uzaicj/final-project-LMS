
import { useState } from "react";
import type { SyntheticEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../../services/api";
import type { SignupResponse } from "../../types/auth";
import { useFormValidation } from "../../hooks/useFormValidation";

import "./register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { errors, isFormValid, handleInputValidation } = useFormValidation([
    "name",
    "email",
    "password",
  ]);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await api.request<SignupResponse>("/signup", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      navigate("/login", {
        state: {
          message: "Tu cuenta se creó correctamente. Ya puedes iniciar sesión.",
        },
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "No se pudo completar el registro. Inténtalo nuevamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth">
      <h1 className="auth__title">Crea tu cuenta</h1>

      <form className="auth__form" onSubmit={handleSubmit}>
        <label htmlFor="register-name">Nombre</label>
        <input
          className="auth__input"
          id="register-name"
          type="text"
          name="name"
          autoComplete="name"
          aria-describedby={
            errors.name ? "register-name-error" : undefined
          }
          value={name}
          minLength={2}
          maxLength={30}
          required
          onChange={(event) => {
            setName(event.target.value);
            handleInputValidation(event);
          }}
        />
        {errors.name && (
          <p className="auth__error" id="register-name-error">
            {errors.name}
          </p>
        )}

        <label htmlFor="register-email">Correo electrónico</label>
        <input
          className="auth__input"
          id="register-email"
          type="email"
          name="email"
          autoComplete="email"
          aria-describedby={
            errors.email ? "register-email-error" : undefined
          }
          value={email}
          required
          onChange={(event) => {
            setEmail(event.target.value);
            handleInputValidation(event);
          }}
        />
        {errors.email && (
          <p className="auth__error" id="register-email-error">
            {errors.email}
          </p>
        )}

        <label htmlFor="register-password">Contraseña</label>
        <input
          className="auth__input"
          id="register-password"
          type="password"
          name="password"
          autoComplete="new-password"
          aria-describedby={
            errors.password ? "register-password-error" : undefined
          }
          value={password}
          minLength={8}
          required
          onChange={(event) => {
            setPassword(event.target.value);
            handleInputValidation(event);
          }}
        />
        {errors.password && (
          <p className="auth__error" id="register-password-error">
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
          {isSubmitting ? "Creando cuenta..." : "Registrarse"}
        </button>
      </form>

      <p className="auth__caption">
        ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </main>
  );
}

export default Register;

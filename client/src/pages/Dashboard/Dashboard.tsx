
import { useEffect, useState } from "react";

import { useAuth } from "../../hooks/useAuth";
import api, { ApiError } from "../../services/api";
import type {
  ProgressResponse,
  StudentProgress,
} from "../../types/progress";

import "./dashboard.css";

function Dashboard() {
  const { currentUser } = useAuth();

  const [progress, setProgress] = useState<StudentProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProgress() {
      try {
        const response = await api.request<ProgressResponse>("/progress");

        if (isMounted) {
          setProgress(response.progress);
        }
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) {
          try {
            const response = await api.request<ProgressResponse>(
              "/progress",
              { method: "POST" },
            );

            if (isMounted) {
              setProgress(response.progress);
            }
          } catch (createError) {
            if (
              createError instanceof ApiError &&
              createError.status === 409
            ) {
              try {
                const response = await api.request<ProgressResponse>(
                  "/progress",
                );

                if (isMounted) {
                  setProgress(response.progress);
                }
              } catch {
                if (isMounted) {
                  setError("No fue posible cargar tu progreso. Inténtalo nuevamente.");
                }
              }
            } else if (isMounted) {
              setError("No fue posible crear tu registro de progreso. Inténtalo nuevamente.");
            }
          }
        } else if (isMounted) {
          setError("No fue posible cargar tu progreso. Inténtalo nuevamente.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProgress();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <p role="status">Cargando tu dashboard...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <main className="dashboard">
      <section className="dashboard__container">
        <header className="dashboard__welcome">
          <h1>Bienvenido, {currentUser?.name}</h1>
          <p>{currentUser?.email}</p>
          <p>Continúa aprendiendo inglés a tu propio ritmo.</p>
        </header>

        <section
          className="dashboard__progress"
          aria-labelledby="progress-title"
        >
          <h2 id="progress-title">Tu progreso</h2>

          <div className="dashboard__stats">
            <article className="dashboard__stat">
              <h3>Lecciones completadas</h3>
              <p>{progress?.completedLessons.length ?? 0}</p>
            </article>

            <article className="dashboard__stat">
              <h3>Intentos de ejercicios</h3>
              <p>{progress?.exerciseAttempts.length ?? 0}</p>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}

export default Dashboard;

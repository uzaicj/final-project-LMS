import type { DictionaryEntry } from "../types/dictionary";

const DICTIONARY_API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en";

export async function getWordDefinition(
  word: string,
): Promise<DictionaryEntry[]> {
  const normalizedWord = word.trim().toLowerCase();

  if (!normalizedWord) {
    throw new Error("Escribe una palabra para buscar.");
  }

  try {
    const response = await fetch(
      `${DICTIONARY_API_URL}/${encodeURIComponent(normalizedWord)}`,
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(
          "No encontramos esa palabra. Verifica la escritura e inténtalo de nuevo.",
        );
      }

      throw new Error(
        "Algo salió mal con la solicitud. Puede ser un problema de conexión o del servidor. Inténtalo de nuevo más tarde.",
      );
    }

    const data: DictionaryEntry[] = await response.json();

    return data;
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("No encontramos")) {
      throw error;
    }

    throw new Error(
      "Algo salió mal con la solicitud. Puede ser un problema de conexión o del servidor. Inténtalo de nuevo más tarde.",
      { cause: error },
    );
  }
}

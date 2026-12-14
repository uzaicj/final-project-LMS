
import { useState } from 'react';
import { getWordDefinition } from '../../utils/dictionary';
import type { DictionaryEntry } from '../../types/dictionary';
import './vocabularysearch.css';

function VocabularySearch() {
  const [word, setWord] = useState('');
  const [entries, setEntries] = useState<DictionaryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsLoading(true);
    setError('');
    setEntries([]);

    try {
      const results = await getWordDefinition(word);
      setEntries(results);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Ocurrió un error inesperado. Inténtalo de nuevo.',
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="vocabulary-search">
      <h2 className="vocabulary-search__title">
        Explora vocabulario en inglés
      </h2>

      <p className="vocabulary-search__description">
        Busca una palabra en inglés y descubre su significado y ejemplos.
      </p>

      <form
        className="vocabulary-search__form"
        onSubmit={handleSubmit}
      >
        <label htmlFor="dictionary-word">
          Palabra en inglés
        </label>

        <input
          id="dictionary-word"
          type="text"
          value={word}
          onChange={(event) => setWord(event.target.value)}
          placeholder="Ej. welcome"
          required
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Buscando...' : 'Buscar palabra'}
        </button>
      </form>

      {isLoading && (
        <p className="vocabulary-search__status" role="status">
          Consultando el diccionario...
        </p>
      )}

      {error && (
        <p className="vocabulary-search__error" role="alert">
          {error}
        </p>
      )}

      {entries.length > 0 && (
        <div className="vocabulary-search__results" aria-live="polite">
          {entries.map((entry) => (
            <article
              className="vocabulary-search__entry"
              key={`${entry.word}-${entry.phonetic ?? 'entry'}`}
            >
              <h3>{entry.word}</h3>

              {entry.phonetic && (
                <p className="vocabulary-search__phonetic">
                  {entry.phonetic}
                </p>
              )}

              {entry.meanings.map((meaning) => (
                <section
                  className="vocabulary-search__meaning"
                  key={`${entry.word}-${meaning.partOfSpeech}`}
                >
                  <h4>{meaning.partOfSpeech}</h4>

                  <ul>
                    {meaning.definitions.map((definition) => (
                      <li
                        key={`${definition.definition}-${definition.example ?? ''}`}
                      >
                        <p>{definition.definition}</p>

                        {definition.example && (
                          <p className="vocabulary-search__example">
                            Example: {definition.example}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default VocabularySearch;

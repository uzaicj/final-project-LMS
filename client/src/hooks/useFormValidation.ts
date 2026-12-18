
import { useState } from 'react';
import type { ChangeEvent } from 'react';

type ValidationErrors = Record<string, string>;
type FieldValidity = Record<string, boolean>;

export function useFormValidation(fields: string[]) {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const [validity, setValidity] = useState<FieldValidity>(() =>
    Object.fromEntries(fields.map((field) => [field, false])),
  );

  function handleInputValidation(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const { name, validity: inputValidity, validationMessage } =
      event.currentTarget;

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: inputValidity.valid ? '' : validationMessage,
    }));

    setValidity((previousValidity) => ({
      ...previousValidity,
      [name]: inputValidity.valid,
    }));
  }

  const isFormValid = fields.every((field) => validity[field] === true);

  return {
    errors,
    isFormValid,
    handleInputValidation,
  };
}

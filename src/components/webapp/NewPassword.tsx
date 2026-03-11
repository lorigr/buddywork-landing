import React, { useContext, useEffect, useState } from "react";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { isValid } from "date-fns";
import { LanguageContext } from "../language-provider";

interface NewPasswordProps {
  onPasswordChange: (password: string) => void;
  onConfirmPasswordChange: (password: string) => void;
}

export default function NewPassword({
  onPasswordChange,
  onConfirmPasswordChange,
}: NewPasswordProps) {
  const { translations } = useContext(LanguageContext);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [validPassword, setValidPassword] = useState(false);
  const [passwordScore, setPasswordScore] = useState(0);
  const [showPasswordConfirmation, setShowPasswordConfirmation] =
    useState(false);
  const [validConfirmPassword, setValidConfirmPassword] = useState(false);
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const isValidPassword = (password: string) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.;_])[A-Za-z\d@$!%*?&.;_]{8,50}$/;
    return passwordRegex.test(password);
  };

  useEffect(() => {
    const isValid = isValidPassword(password) && password.length > 0;
    setValidPassword(isValid);
    setValidConfirmPassword(
      passwordConfirmation.length > 0 && password === passwordConfirmation,
    );
    // Update password score
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[@$!%*?&.;_]/.test(password)) score++;
    setPasswordScore(score);
    onPasswordChange(password);
    onConfirmPasswordChange(passwordConfirmation);
  }, [
    password,
    passwordConfirmation,
    onPasswordChange,
    onConfirmPasswordChange,
  ]);

  return (
    <div>
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium leading-6 text-base-content"
        >
          Password
        </label>
        <div className="relative mt-2">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            required
            className={`peer block w-full rounded-md bg-base-200 py-1.5 text-base-content shadow-sm ring-2 ring-inset placeholder:text-gray-400 focus:ring-primary sm:text-sm sm:leading-6 ${
              validPassword ? "ring-green-500" : "ring-red-500"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 top-0 mt-3 flex items-center pr-3 align-top text-primary"
          >
            {showPassword ? <AiFillEye /> : <AiFillEyeInvisible />}
          </button>

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-base-300">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(passwordScore / 5) * 100}%` }}
            />
          </div>
          <div className="mt-2 text-sm">
            {translations.password_must_be}:
            <ul className="pl-2">
              <li>
                {password.length >= 8 ? (
                  <CheckIcon className="inline-block h-4 w-4 text-green-500" />
                ) : (
                  <XMarkIcon className="inline-block h-4 w-4 text-red-500" />
                )}
                &nbsp;{translations.at_least}
              </li>
              <li>
                {/[a-z]/.test(password) ? (
                  <CheckIcon className="inline-block h-4 w-4 text-green-500" />
                ) : (
                  <XMarkIcon className="inline-block h-4 w-4 text-red-500" />
                )}
                &nbsp;{translations.one_lowercase}
              </li>
              <li>
                {/[A-Z]/.test(password) ? (
                  <CheckIcon className="inline-block h-4 w-4 text-green-500" />
                ) : (
                  <XMarkIcon className="inline-block h-4 w-4 text-red-500" />
                )}
                &nbsp;{translations.one_uppercase}
              </li>
              <li>
                {/\d/.test(password) ? (
                  <CheckIcon className="inline-block h-4 w-4 text-green-500" />
                ) : (
                  <XMarkIcon className="inline-block h-4 w-4 text-red-500" />
                )}
                &nbsp;{translations.one_number}
              </li>
              <li>
                {/[@$!%*?&.;_]/.test(password) ? (
                  <CheckIcon className="inline-block h-4 w-4 text-green-500" />
                ) : (
                  <XMarkIcon className="inline-block h-4 w-4 text-red-500" />
                )}
                &nbsp;{translations.special_characters}
              </li>
            </ul>
          </div>
        </div>

        <div>
          <label
            htmlFor="confirm_password"
            className="block text-sm font-medium leading-6 text-base-content"
          >
            {translations.confirm_password}
          </label>
          <div className="relative mt-2">
            <input
              id="confirm_password"
              name="confirm_password"
              type={showPasswordConfirmation ? "text" : "password"}
              autoComplete="current-password"
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              required
              className={`block w-full rounded-md bg-base-200 py-1.5 text-base-content shadow-sm ring-2 ring-inset placeholder:text-gray-400 focus:ring-primary sm:text-sm sm:leading-6 ${
                validConfirmPassword ? "ring-green-500" : "ring-red-500"
              }`}
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswordConfirmation(!showPasswordConfirmation)
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-primary"
            >
              {showPasswordConfirmation ? (
                <AiFillEye />
              ) : (
                <AiFillEyeInvisible />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

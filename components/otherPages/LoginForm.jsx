"use client";
import { useForm, useStore } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { AuthService } from "@/services/auth.service";
import { useTranslations } from "next-intl";

const authService = new AuthService();

export default function LoginForm() {
  const t = useTranslations("login.form");
  const [passwordType, setPasswordType] = useState("password");
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const formOpts = {
    defaultValues: {
      email: "",
      password: "",
      remember: true,
    },
    onSubmit: async ({ value }) => {
      try {
        const formState = {
          email: value.email,
          password: value.password,
        };

        const ok = await authService.login(formState);

        if (ok && isMounted) {
          router.push("/shop-categories-top");
        }
      } catch (error) {
        console.error("Login error:", error.data.message);
        toast.error(error.response?.data.message || error?.data.message);
      }
    },
  };

  const form = useForm({
    ...formOpts,
  });

  const formErrors = useStore(form.store, (formState) => formState.errors);

  const togglePassword = () => {
    setPasswordType((prevType) =>
      prevType === "password" ? "text" : "password"
    );
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="form-login form-has-password"
    >
      <div className="wrap">
        {formErrors.map((error) => (
          <p key={error}>{error}</p>
        ))}

        <form.Field
          name="email"
          validators={{
            onChange: ({ value }) =>
              !value
                ? t("errors.emailRequired")
                : !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                ? t("errors.invalidEmail")
                : undefined,
          }}
        >
          {(field) => (
            <div>
              <input
                className=""
                type="email"
                placeholder={t("emailPlaceholder")}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
                autoComplete="email"
              />
              {field.state.meta.errors.map((error) => (
                <p
                  className="alert alert-danger p-1 mt-1 fs-sm px-2"
                  key={error}
                >
                  {error}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field
          name="password"
          validators={{
            onChange: ({ value }) =>
              !value
                ? t("errors.passwordRequired")
                : value.length < 8
                ? t("errors.passwordLength")
                : undefined,
          }}
        >
          {(field) => (
            <>
              <div className="position-relative password-item">
                <input
                  className="input-password"
                  type={passwordType}
                  placeholder={t("passwordPlaceholder")}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  required
                />
                <span
                  className={`toggle-password ${
                    !(passwordType === "text") ? "unshow" : ""
                  }`}
                  onClick={togglePassword}
                >
                  <i
                    className={`icon-eye-${
                      !(passwordType === "text") ? "hide" : "show"
                    }-line`}
                  />
                </span>
              </div>
              {field.state.meta.errors.map((error) => (
                <p
                  className="alert alert-danger p-1 mt-1 fs-sm px-2"
                  key={error}
                >
                  {error}
                </p>
              ))}
            </>
          )}
        </form.Field>

        <div className="d-flex align-items-center justify-content-between">
          <form.Field name="remember">
            {(field) => (
              <div className="tf-cart-checkbox">
                <div className="tf-checkbox-wrapp">
                  <input
                    className=""
                    type="checkbox"
                    id="login-form_agree"
                    checked={field.state.value}
                    onChange={(e) => field.handleChange(e.target.checked)}
                  />
                  <div>
                    <i className="icon-check" />
                  </div>
                </div>
                <label htmlFor="login-form_agree">{t("rememberMe")}</label>
              </div>
            )}
          </form.Field>
          <Link
            href={`/forget-password`}
            className="font-2 text-button forget-password link"
          >
            {t("forgotPassword")}
          </Link>
        </div>

        <form.Subscribe
          selector={(formState) => [
            formState.canSubmit,
            formState.isSubmitting,
          ]}
        >
          {([canSubmit, isSubmitting]) => (
            <div className="button-submit">
              {isSubmitting ? (
                <div className="w-50px d-flex justify-content-center bg-white border border-2 border-black py-2 rounded-3">
                  <div
                    className="spinner-border text-black"
                    role="status"
                  ></div>
                </div>
              ) : (
                <button
                  className="tf-btn btn-fill"
                  type="submit"
                  disabled={!canSubmit}
                >
                  <span className="text text-button">{t("loginButton")}</span>
                </button>
              )}
            </div>
          )}
        </form.Subscribe>
      </div>
    </form>
  );
}

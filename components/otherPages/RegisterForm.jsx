"use client";

import { AuthService } from "@/services/auth.service";
import { useForm, useStore } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";

const authService = new AuthService();

function RegisterForm() {
  const t = useTranslations("register.form");
  const [passwordType, setPasswordType] = useState("password");
  const [confirmPasswordType, setConfirmPasswordType] = useState("password");
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const isRTL = localStorage.getItem("isRtl")
    ? JSON.parse(localStorage.getItem("isRtl"))
    : false;
  const dir = isRTL ? "rtl" : "ltr";

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const formOpts = {
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      age: 0,
      agree_checkbox: true,
    },
    onSubmit: async ({ value }) => {
      try {
        const formState = {
          name: value.name,
          phone: value.phone,
          email: value.email,
          password: value.password,
        };
        const ok = await authService.register(formState);

        if (ok) {
          if (isMounted) {
            router.push("/my-account");
          }
        }
      } catch (error) {
        console.error("Registration error:", error);
        toast.error(error?.response?.data.message || error?.data.message);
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

  const toggleConfirmPassword = () => {
    setConfirmPasswordType((prevType) =>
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
          name="name"
          validators={{
            onChange: ({ value }) =>
              !value ? t("errors.nameRequired") : undefined,
          }}
        >
          {(field) => (
            <div>
              <input
                name="name"
                type="text"
                placeholder={t("namePlaceholder")}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
                autoComplete="false"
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
                name="email"
                type="email"
                placeholder={t("emailPlaceholder")}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
                autoComplete="false"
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
          name="phone"
          validators={{
            onChange: ({ value }) =>
              !value
                ? t("errors.phoneRequired")
                : !/^[0-9]{10,15}$/.test(value)
                ? t("errors.invalidPhone")
                : undefined,
          }}
        >
          {(field) => (
            <div>
              <input
                dir={dir}
                name="phone"
                type="tel"
                placeholder={t("phonePlaceholder")}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
                autoComplete="false"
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
                  autoComplete="false"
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
                <p className="alert alert-danger p-1 fs-sm px-2" key={error}>
                  {error}
                </p>
              ))}
            </>
          )}
        </form.Field>

        <form.Field
          name="confirmPassword"
          validators={{
            onChange: ({ value, fieldApi }) => {
              if (!value) return t("errors.confirmPassword");
              const passwordValue = fieldApi.form.getFieldValue("password");
              if (value !== passwordValue) return t("errors.passwordMismatch");
              return undefined;
            },
          }}
        >
          {(field) => (
            <>
              <div className="position-relative password-item">
                <input
                  className="input-password"
                  type={confirmPasswordType}
                  placeholder={t("confirmPasswordPlaceholder")}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  required
                />
                <span
                  className={`toggle-password ${
                    confirmPasswordType !== "text" ? "unshow" : ""
                  }`}
                  onClick={toggleConfirmPassword}
                >
                  <i
                    className={`icon-eye-${
                      confirmPasswordType !== "text" ? "hide" : "show"
                    }-line`}
                  />
                </span>
              </div>
              {field.state.meta.errors.map((error) => (
                <p className="alert alert-danger p-1 fs-sm px-2" key={error}>
                  {error}
                </p>
              ))}
            </>
          )}
        </form.Field>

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
                  <span className="text text-button">
                    {t("registerButton")}
                  </span>
                </button>
              )}
            </div>
          )}
        </form.Subscribe>
      </div>
    </form>
  );
}

export default RegisterForm;

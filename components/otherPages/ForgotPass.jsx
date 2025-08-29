"use client";
import { useForm, useStore } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { AuthService } from "@/services/auth.service";
import { useTranslations } from "next-intl";

const authService = new AuthService();

export default function ForgotPass() {
  const t = useTranslations("ForgotPasswordPage.form");
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const formOpts = {
    defaultValues: {
      email: "",
    },
    onSubmit: async ({ value }) => {      
      try {
        const ok = await authService.forgotPassword(value);

        if (ok && isMounted) {
          toast.success(t("successMessage"));
          router.push("/login");
        }
      } catch (error) {
        console.error("Forgot password error:", error);
        // toast.error(t("errors.submissionFailed"));
        toast.error(error?.response?.data.message || error?.data.message);
      }
    },
  };

  const form = useForm({
    ...formOpts,
  });

  const formErrors = useStore(form.store, (formState) => formState.errors);

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="login-wrap">
          <div className="left">
            <div className="heading">
              <h4 className="mb_8">{t("title")}</h4>
              <p>{t("description")}</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
              }}
              className="form-login"
            >
              <div className="wrap">
                {formErrors.map((error) => (
                  <p
                    className="alert alert-danger p-1 mt-1 fs-sm px-2"
                    key={error}
                  >
                    {error}
                  </p>
                ))}

                <form.Field
                  name="email"
                  validators={{
                    onChange: ({ value }) =>
                      !value
                        ? t("errors.emailRequired")
                        : !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
                            value
                          )
                        ? t("errors.invalidEmail")
                        : undefined,
                  }}
                >
                  {(field) => (
                    <fieldset>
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
                    </fieldset>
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
                            {t("submitButton")}
                          </span>
                        </button>
                      )}
                    </div>
                  )}
                </form.Subscribe>
              </div>
            </form>
          </div>
          <div className="right">
            <h4 className="mb_8">{t("newCustomer.title")}</h4>
            <p className="text-secondary">{t("newCustomer.description")}</p>
            <Link href={`/register`} className="tf-btn btn-fill">
              <span className="text text-button">
                {t("newCustomer.registerButton")}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import React from "react";
import { useForm, useStore } from "@tanstack/react-form";
import { toast } from "react-toastify";
import apiClient from "@/services/apiClient";
import { useTranslations } from "next-intl";

export default function Contact1() {
  const t = useTranslations("contactUs");
  const formOpts = {
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
    onSubmit: async ({ value }) => {
      try {
        const { data } = await apiClient.post("/contact_us/create", value);
        if (data.success) {
          toast.success(data.message);
          form.reset();
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        console.error("Contact form error:", error);
        toast.error(error.response?.data.message || error?.data.message);
      }
    },
  };

  const form = useForm({ ...formOpts });
  const formErrors = useStore(form.store, (state) => state.errors);

  return (
    <section className="flat-spacing pt-0">
      <div className="container">
        <div className="heading-section text-center">
          <h3 className="heading">{t("heading")}</h3>
          <p className="subheading">{t("subheading")}</p>
        </div>

        {formErrors.length > 0 && (
          <div className="tfSubscribeMsg footer-sub-element active">
            {formErrors.map((err, idx) => (
              <p key={idx} style={{ color: "red" }}>
                {err}
              </p>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="form-leave-comment"
        >
          <div className="wrap">
            <div className="cols">
              <form.Field
                name="name"
                validators={{
                  onChange: ({ value }) =>
                    !value ? t("form.name.error") : undefined,
                }}
              >
                {(field) => (
                  <fieldset>
                    <input
                      type="text"
                      placeholder={t("form.name.placeholder")}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      required
                    />
                    {field.state.meta.errors.map((err) => (
                      <p
                        className="alert alert-danger p-1 mt-1 fs-sm px-2"
                        key={err}
                      >
                        {err}
                      </p>
                    ))}
                  </fieldset>
                )}
              </form.Field>

              <form.Field
                name="email"
                validators={{
                  onChange: ({ value }) =>
                    !value
                      ? t("form.email.error.required")
                      : !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                      ? t("form.email.error.invalid")
                      : undefined,
                }}
              >
                {(field) => (
                  <fieldset>
                    <input
                      type="email"
                      placeholder={t("form.email.placeholder")}
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      required
                    />
                    {field.state.meta.errors.map((err) => (
                      <p
                        className="alert alert-danger p-1 mt-1 fs-sm px-2"
                        key={err}
                      >
                        {err}
                      </p>
                    ))}
                  </fieldset>
                )}
              </form.Field>
            </div>

            <form.Field
              name="message"
              validators={{
                onChange: ({ value }) =>
                  !value ? t("form.message.error") : undefined,
              }}
            >
              {(field) => (
                <fieldset>
                  <textarea
                    rows="4"
                    placeholder={t("form.message.placeholder")}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    required
                  />
                  {field.state.meta.errors.map((err) => (
                    <p
                      className="alert alert-danger p-1 mt-1 fs-sm px-2"
                      key={err}
                    >
                      {err}
                    </p>
                  ))}
                </fieldset>
              )}
            </form.Field>
          </div>

          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
          >
            {([canSubmit, isSubmitting]) => (
              <div className="button-submit text-center">
                {isSubmitting ? (
                  <div className="w-50px d-flex justify-content-center bg-white border border-2 border-black py-2 rounded-3">
                    <div className="spinner-border text-black" role="status" />
                  </div>
                ) : (
                  <button
                    className="tf-btn btn-fill"
                    type="submit"
                    disabled={!canSubmit}
                  >
                    <span className="text text-button">
                      {t("form.submit.text")}
                    </span>
                  </button>
                )}
              </div>
            )}
          </form.Subscribe>
        </form>
      </div>
    </section>
  );
}

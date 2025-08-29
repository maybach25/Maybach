"use client";
import apiClient from "@/services/apiClient";
import { useForm } from "@tanstack/react-form";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function GuestInfoForm({ setInfoForm }) {
  const t = useTranslations("checkout");
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  const form = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "",
      city: "",
      street: "",
      state: "",
      postalCode: "",
      note: "",
    },
    onSubmit: async ({ value }) => {
      // This will be handled by parent component
    },
  });

  // Update parent component when form changes
  useEffect(() => {
    const subscription = form.store.subscribe(() => {
      const values = {
        firstName: form.getFieldValue("firstName"),
        lastName: form.getFieldValue("lastName"),
        email: form.getFieldValue("email"),
        phone: form.getFieldValue("phone"),
        country: form.getFieldValue("country"),
        city: form.getFieldValue("city"),
        street: form.getFieldValue("street"),
        state: form.getFieldValue("state"),
        postalCode: form.getFieldValue("postalCode"),
        note: form.getFieldValue("note"),
      };

      setInfoForm({
        name: `${values.firstName} ${values.lastName}`,
        email: values.email,
        phone: values.phone,
        country_id: values.country,
        state_id: values.state,
        city_id: values.city,
        street: values.street,
        postal_code: values.postalCode,
        note: values.note,
        user_token: localStorage.getItem("cartToken"),
      });
    });
    return () => subscription();
  }, [form, setInfoForm]);

  // Fetch countries on mount
  useEffect(() => {
    const fetchCountries = async () => {
      setLoadingCountries(true);
      try {
        const { data } = await apiClient.get("/countries");
        if (data.success) {
          setCountries(data.data);
        }
      } catch (error) {
        console.error("Error fetching countries:", error);
        toast.error(error.response?.data.message || error?.data.message);
      } finally {
        setLoadingCountries(false);
      }
    };
    fetchCountries();
  }, [t]);

  // Fetch states when country changes
  useEffect(() => {
    const countryId = form.getFieldValue("country");
    if (!countryId) {
      setStates([]);
      form.setFieldValue("state", "");
      form.setFieldValue("city", "");
      return;
    }

    const fetchStates = async () => {
      setLoadingStates(true);
      try {
        const { data } = await apiClient.get(`/states?country_id=${countryId}`);
        if (data.success) {
          setStates(data.data);
          setCities([]);
          form.setFieldValue("state", "");
          form.setFieldValue("city", "");
        }
      } catch (error) {
        console.error("Error fetching states:", error);
        toast.error(error.response?.data.message || error?.data.message);
      } finally {
        setLoadingStates(false);
      }
    };

    fetchStates();
  }, [form.getFieldValue("country")]);

  // Fetch cities when state changes
  useEffect(() => {
    const countryId = form.getFieldValue("country");
    const stateId = form.getFieldValue("state");

    if (!countryId || !stateId) {
      setCities([]);
      form.setFieldValue("city", "");
      return;
    }

    const fetchCities = async () => {
      setLoadingCities(true);
      try {
        const { data } = await apiClient.get(
          `/cities?country_id=${countryId}&state_id=${stateId}`
        );
        if (data.success) {
          setCities(data.data);
          form.setFieldValue("city", "");
        }
      } catch (error) {
        console.error("Error fetching cities:", error);
        toast.error(error.response?.data.message || error?.data.message);
      } finally {
        setLoadingCities(false);
      }
    };

    fetchCities();
  }, [form.getFieldValue("state")]);

  return (
    <>
      <h5 className="title">{t("information")}</h5>
      <form
        className="info-box"
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
      >
        {/* First Name & Last Name Fields (required) */}
        <div className="grid-2">
          <form.Field
            name="firstName"
            validators={{
              onChange: ({ value }) =>
                !value ? t("validation.required") : undefined,
            }}
          >
            {(field) => (
              <div>
                <input
                  type="text"
                  placeholder={`${t("addressFields.firstName")} *`}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  required
                />
                {field.state.meta.errors.map((error) => (
                  <p className="text-red-500 text-xs mt-1" key={error}>
                    {error}
                  </p>
                ))}
              </div>
            )}
          </form.Field>

          <form.Field
            name="lastName"
            validators={{
              onChange: ({ value }) =>
                !value ? t("validation.required") : undefined,
            }}
          >
            {(field) => (
              <div>
                <input
                  type="text"
                  placeholder={`${t("addressFields.lastName")} *`}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  required
                />
                {field.state.meta.errors.map((error) => (
                  <p className="text-red-500 text-xs mt-1" key={error}>
                    {error}
                  </p>
                ))}
              </div>
            )}
          </form.Field>
        </div>

        {/* Email (optional) & Phone (required) Fields */}
        <div className="grid-2">
          <form.Field
            name="email"
            validators={{
              onChange: ({ value }) =>
                value && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                  ? t("validation.invalidEmail")
                  : undefined,
            }}
          >
            {(field) => (
              <div>
                <input
                  type="email"
                  placeholder={t("addressFields.email")}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.map((error) => (
                  <p className="text-red-500 text-xs mt-1" key={error}>
                    {error}
                  </p>
                ))}
              </div>
            )}
          </form.Field>

          <form.Field
            name="phone"
            validators={{
              onChange: ({ value }) => {
                if (!value) {
                  return t("validation.required");
                }
                // Basic validation - at least 10 digits
                const digitsOnly = value.replace(/[^0-9]/g, "");
                if (digitsOnly.length < 10) {
                  return t("validation.phoneTooShort");
                }
                return undefined;
              },
            }}
          >
            {(field) => (
              <div>
                <input
                  type="tel"
                  placeholder={`${t("addressFields.phone")} *`}
                  value={field.state.value}
                  onChange={(e) => {
                    // Remove all non-numeric characters
                    const numericValue = e.target.value.replace(/[^0-9]/g, "");
                    field.handleChange(numericValue);
                  }}
                  required
                  // Prevent non-numeric key presses
                  onKeyDown={(e) => {
                    // Allow: backspace, delete, tab, escape, enter
                    if (
                      [46, 8, 9, 27, 13].includes(e.keyCode) ||
                      // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
                      (e.keyCode === 65 && e.ctrlKey === true) ||
                      (e.keyCode === 67 && e.ctrlKey === true) ||
                      (e.keyCode === 86 && e.ctrlKey === true) ||
                      (e.keyCode === 88 && e.ctrlKey === true) ||
                      // Allow: home, end, left, right
                      (e.keyCode >= 35 && e.keyCode <= 39)
                    ) {
                      return;
                    }
                    // Prevent if not a number
                    if (
                      (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
                      (e.keyCode < 96 || e.keyCode > 105)
                    ) {
                      e.preventDefault();
                    }
                  }}
                  // Prevent paste of non-numeric content
                  onPaste={(e) => {
                    const pasteData = e.clipboardData.getData("text/plain");
                    if (!/^\d+$/.test(pasteData)) {
                      e.preventDefault();
                    }
                  }}
                />
                {field.state.meta.errors.map((error) => (
                  <p className="text-red-500 text-xs mt-1" key={error}>
                    {error}
                  </p>
                ))}
              </div>
            )}
          </form.Field>
        </div>

        {/* Country Select (required) */}
        <div className="tf-select">
          <form.Field
            name="country"
            validators={{
              onChange: ({ value }) =>
                !value ? t("validation.required") : undefined,
            }}
          >
            {(field) => (
              <div>
                <select
                  className="text-title"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  disabled={loadingCountries}
                  required
                >
                  <option value="">{t("addressFields.country")} *</option>
                  {loadingCountries ? (
                    <option value="" disabled>
                      {t("loading")}...
                    </option>
                  ) : (
                    countries?.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))
                  )}
                </select>
                {field.state.meta.errors.map((error) => (
                  <p className="text-red-500 text-xs mt-1" key={error}>
                    {error}
                  </p>
                ))}
              </div>
            )}
          </form.Field>
        </div>

        {/* State & City Select (both required) */}
        <div className="grid-2">
          <div className="tf-select">
            <form.Field
              name="state"
              validators={{
                onChange: ({ value }) =>
                  !value ? t("validation.required") : undefined,
              }}
            >
              {(field) => (
                <div>
                  <select
                    className="text-title"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    disabled={!form.getFieldValue("country") || loadingStates}
                    required
                  >
                    {loadingStates ? (
                      <option value="">{t("loading")}...</option>
                    ) : (
                      <>
                        <option value="">{t("addressFields.state")} *</option>
                        {states?.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </>
                    )}
                  </select>
                  {field.state.meta.errors.map((error) => (
                    <p className="text-red-500 text-xs mt-1" key={error}>
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>
          </div>
          <div className="tf-select">
            <form.Field
              name="city"
              validators={{
                onChange: ({ value }) =>
                  !value ? t("validation.required") : undefined,
              }}
            >
              {(field) => (
                <div>
                  <select
                    className="text-title"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    disabled={!form.getFieldValue("state") || loadingCities}
                    required
                  >
                    {loadingCities ? (
                      <option value="">{t("loading")}...</option>
                    ) : (
                      <>
                        <option value="">{t("addressFields.city")} *</option>
                        {cities?.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </>
                    )}
                  </select>
                  {field.state.meta.errors.map((error) => (
                    <p className="text-red-500 text-xs mt-1" key={error}>
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </form.Field>
          </div>
        </div>

        {/* Street (required) & Postal Code (optional) Fields */}
        <div className="grid-2">
          <form.Field
            name="street"
            validators={{
              onChange: ({ value }) =>
                !value ? t("validation.required") : undefined,
            }}
          >
            {(field) => (
              <div>
                <input
                  type="text"
                  placeholder={`${t("addressFields.street")} *`}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  required
                />
                {field.state.meta.errors.map((error) => (
                  <p className="text-red-500 text-xs mt-1" key={error}>
                    {error}
                  </p>
                ))}
              </div>
            )}
          </form.Field>
          <form.Field name="postalCode">
            {(field) => (
              <div>
                <input
                  type="number"
                  placeholder={t("addressFields.postalCode")}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </div>
            )}
          </form.Field>
        </div>

        {/* Note Field (optional) */}
        <form.Field name="note">
          {(field) => (
            <textarea
              placeholder={t("addressFields.note")}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
          )}
        </form.Field>
      </form>
    </>
  );
}

export default GuestInfoForm;

"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getUserProfile,
  updateUserProfile,
  changeUserPassword,
} from "@/services/account/profile";
import { useTranslations } from "next-intl";

export default function Information() {
  const t = useTranslations("account.information");

  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [submittingProfile, setSubmittingProfile] = useState(false);
  const [submittingPassword, setSubmittingPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [passwordType, setPasswordType] = useState("password");
  const [confirmPasswordType, setConfirmPasswordType] = useState("password");
  const [newPasswordType, setNewPasswordType] = useState("password");

  useEffect(() => {
    getUserProfile()
      .then((data) => {
        setForm({ name: data.name, email: data.email, phone: data.phone });
      })
      .catch(() =>
        toast.error(error.response?.data.message || error?.data.message)
      )
      .finally(() => setLoading(false));
  }, [t]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmittingProfile(true);
    try {
      const res = await updateUserProfile(form);
      toast.success(res.message);
    } catch (error) {
      const message = error.response?.data.message || error?.data.message;
      toast.error(message);
    } finally {
      setSubmittingProfile(false);
    }
  };

  const handlePasswordChange = async () => {
    if (!passwords.old_password || !passwords.new_password) {
      toast.error(t("errors.fillBoth"));
      return;
    }

    if (passwords.new_password !== passwords.confirm_password) {
      toast.error(t("errors.mismatch"));
      return;
    }

    try {
      setSubmittingPassword(true);
      const res = await changeUserPassword({
        old_password: passwords.old_password,
        new_password: passwords.new_password,
      });

      toast.success(res.message);
      setPasswords({
        old_password: "",
        new_password: "",
        confirm_password: "",
      });
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        t("errors.changePassword");
      toast.error(msg);
    } finally {
      setSubmittingPassword(false);
    }
  };

  const togglePassword = () =>
    setPasswordType((prev) => (prev === "password" ? "text" : "password"));
  const toggleConfirmPassword = () =>
    setConfirmPasswordType((prev) =>
      prev === "password" ? "text" : "password"
    );
  const toggleNewPassword = () =>
    setNewPasswordType((prev) => (prev === "password" ? "text" : "password"));

  const renderInput = (type, placeholder, value, onChange) => (
    <fieldset className="relative">
      {loading ? (
        <div className="h-11 flex items-center justify-center border border-gray-300 rounded">
          <div className="loader spinner-border w-4 h-4 text-gray-400" />
        </div>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
        />
      )}
    </fieldset>
  );

  return (
    <div className="my-account-content">
      <div className="account-details">
        {/* PROFILE FORM */}
        <form
          onSubmit={handleSubmit}
          className="form-account-details form-has-password"
        >
          <div className="account-info">
            <h5 className="title">{t("title")}</h5>
            <div className="cols mb_20">
              {renderInput("text", t("form.name"), form.name, (e) =>
                setForm({ ...form, name: e.target.value })
              )}
              {renderInput("email", t("form.email"), form.email, (e) =>
                setForm({ ...form, email: e.target.value })
              )}
            </div>
            <div className="cols mb_20">
              {renderInput("text", t("form.phone"), form.phone, (e) =>
                setForm({ ...form, phone: e.target.value })
              )}
            </div>
          </div>

          <div className="button-submit">
            <button
              className="tf-btn btn-fill"
              type="submit"
              disabled={submittingProfile}
            >
              <span className="text text-button">
                {submittingProfile ? t("form.saving") : t("form.update")}
              </span>
            </button>
          </div>
        </form>

        <hr />

        {/* PASSWORD FORM */}
        <div className="account-password mt-10">
          <h5 className="title">{t("password.title")}</h5>
          <fieldset className="position-relative password-item mb_20">
            <input
              className="input-password"
              type={passwordType}
              placeholder={t("password.current")}
              value={passwords.old_password}
              onChange={(e) =>
                setPasswords({ ...passwords, old_password: e.target.value })
              }
            />
            <span
              className={`toggle-password ${
                passwordType !== "text" ? "unshow" : ""
              }`}
              onClick={togglePassword}
            >
              <i
                className={`icon-eye-${
                  passwordType !== "text" ? "hide" : "show"
                }-line`}
              />
            </span>
          </fieldset>

          <fieldset className="position-relative password-item mb_20">
            <input
              className="input-password"
              type={newPasswordType}
              placeholder={t("password.new")}
              value={passwords.new_password}
              onChange={(e) =>
                setPasswords({ ...passwords, new_password: e.target.value })
              }
            />
            <span
              className={`toggle-password ${
                newPasswordType !== "text" ? "unshow" : ""
              }`}
              onClick={toggleNewPassword}
            >
              <i
                className={`icon-eye-${
                  newPasswordType !== "text" ? "hide" : "show"
                }-line`}
              />
            </span>
          </fieldset>

          <fieldset className="position-relative password-item">
            <input
              className="input-password"
              type={confirmPasswordType}
              placeholder={t("password.confirm")}
              value={passwords.confirm_password}
              onChange={(e) =>
                setPasswords({ ...passwords, confirm_password: e.target.value })
              }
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
          </fieldset>

          <div className="button-submit mt-6">
            <button
              className="tf-btn btn-outline"
              type="button"
              onClick={handlePasswordChange}
              disabled={submittingPassword}
            >
              <span className="text text-button">
                {submittingPassword ? t("form.saving") : t("password.change")}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

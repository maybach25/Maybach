"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getCities } from "@/services/account/city";
import {
  createAddress,
  getAddresses,
  deleteAddress,
  updateAddress,
} from "@/services/account/address";
import { useTranslations } from "next-intl";

export default function Address() {
  const t = useTranslations("account.address");

  const [cities, setCities] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({
    id: null,
    city_id: "",
    address: "",
    phone: "",
    country_id:1,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [cityList, addressList] = await Promise.all([
          getCities(),
          getAddresses(),
        ]);
        setCities(cityList);
        setAddresses(addressList);
      } catch (err) {
        toast.error(err.response?.data.message || err?.data.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [t]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.address) newErrors.address = t("validation.address");
    if (!form.phone) newErrors.phone = t("validation.phone");
    if (!form.city_id) newErrors.city_id = t("validation.city");

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = form.id
        ? await updateAddress(form.id, form)
        : await createAddress(form);
      toast.success(res.message);
      const updated = await getAddresses();
      setAddresses(updated);
      setForm({ id: null, city_id: "", address: "", phone: "",country_id: 1 });
      document.querySelector(".createForm")?.classList.remove("d-block");
    } catch (error) {
      toast.error(error.response?.data.message || error?.data.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (address) => {
    setForm({
      id: address.id,
      address: address.address,
      phone: address.phone,
      city_id: String(address.city?.id || ""),
      country_id: 1 

    });
    document.querySelector(".createForm")?.classList.add("d-block");
  };

  const handleDelete = async (id) => {
    try {
      await deleteAddress(id);
      // toast.success(t("messages.deleted"));
      const updated = await getAddresses();
      setAddresses(updated);
    } catch (error) {
      toast.error(error.response?.data.message || error?.data.message);
    }
  };

  return (
    <div className="my-account-content">
      <div className="account-address">
        <div className="text-center widget-inner-address">
          <button
            className="tf-btn btn-fill radius-4 mb_20 btn-address"
            onClick={() =>
              document.querySelector(".createForm")?.classList.toggle("d-block")
            }
          >
            <span className="text text-caption-1">{t("btn.addNew")}</span>
          </button>

          {/* Form */}
          <form
            className="show-form-address wd-form-address createForm"
            onSubmit={handleSubmit}
          >
            <div className="title">
              {form.id ? t("form.editTitle") : t("form.addTitle")}
            </div>
            <div className="cols mb_20">
              <input
                type="text"
                placeholder={t("form.address")}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
              {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

              <input
                type="text"
                placeholder={t("form.phone")}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
            </div>
            <div className="tf-select mb_20">
              <select
                value={form.city_id}
                onChange={(e) => setForm({ ...form, city_id: e.target.value })}
                required
                className="w-full p-2 border border-gray-300 rounded"
              >
                <option value="">{t("form.selectCity")}</option>
                {cities.map((city) => (
                  <option key={city.id} value={String(city.id)}>
                    {city.name}
                  </option>
                ))}
              </select>
              {errors.city_id && <p className="text-red-500 text-sm">{errors.city_id}</p>}
            </div>
            <div className="d-flex align-items-center justify-content-center gap-4">
              <button type="submit" className="tf-btn btn-fill radius-4" disabled={submitting}>
                <span className="text">
                  {form.id ? t("form.update") : t("form.add")}
                </span>
              </button>
              <span
                className="tf-btn btn-fill radius-4 btn-hide-address"
                onClick={() => {
                  setForm({ id: null, city_id: "", address: "", phone: "" });
                  document.querySelector(".createForm")?.classList.remove("d-block");
                }}
              >
                <span className="text">{t("form.cancel")}</span>
              </span>
            </div>
          </form>

          {/* Loader or List */}
          {loading ? (
            <div className="text-center py-10">
              <span className="loader spinner-border text-black" />
            </div>
          ) : (
            <div className="list-account-address grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {addresses.map((address, idx) => (
                <div
                  key={idx}
                  className="account-address-item border rounded-lg p-4 shadow-sm bg-white text-center"
                >
                  <h6 className="text-lg font-semibold mb-2">
                    {t("item.title", { number: idx + 1 })}
                  </h6>
                  <p className="text-gray-700">{address.address}</p>
                  <p className="text-gray-600">{address.phone}</p>
                  <p className="text-gray-500 italic">
                    {address.city?.name || t("item.cityNotFound")}
                  </p>
                  <div className="d-flex gap-10 justify-content-center">
                    <button
                      className="btn-view-cart text-white border-black hover:bg-white hover:text-black"
                      onClick={() => handleDelete(address.id)}
                    >
                      {t("item.delete")}
                    </button>
                    <button
                      className="tf-btn btn-fill radius-4 btn-address"
                      onClick={() => handleEdit(address)}
                    >
                      {t("item.edit")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

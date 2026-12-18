
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Home,
  PawPrint,
  Pencil,
  Trash2,
  Save,
  X,
  Loader2,
  CalendarDays,
  ClipboardList,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Customer = {
  id: string;
  business_id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  street_address: string | null;
  suburb: string | null;
  state: string | null;
  postcode: string | null;
  property_type: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  pets: boolean | null;
  access_instructions: string | null;
  parking_instructions: string | null;
  notes: string | null;
  created_at: string;
};

export default function CustomerProfilePage() {
  const supabase = createClient();
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [form, setForm] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (id) loadCustomer();
  }, [id]);

  async function loadCustomer() {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("customers")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchError) {
      setError(fetchError.message);
    } else if (!data) {
      setError("Customer not found or you don't have permission to view them.");
    } else {
      const record = data as Customer;
      setCustomer(record);
      setForm(record);
    }

    setLoading(false);
  }

  function updateField(
    field: keyof Customer,
    value: string | number | boolean | null
  ) {
    setForm((previous) =>
      previous ? { ...previous, [field]: value } : previous
    );
  }

  async function saveCustomer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form) return;

    setSaving(true);
    setError("");
    setSuccess("");

    const { data, error: updateError } = await supabase
      .from("customers")
      .update({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email?.trim() || null,
        phone: form.phone?.trim() || null,
        street_address: form.street_address?.trim() || null,
        suburb: form.suburb?.trim() || null,
        state: form.state?.trim() || null,
        postcode: form.postcode?.trim() || null,
        property_type: form.property_type || null,
        bedrooms: form.bedrooms,
        bathrooms: form.bathrooms,
        pets: form.pets,
        access_instructions: form.access_instructions?.trim() || null,
        parking_instructions: form.parking_instructions?.trim() || null,
        notes: form.notes?.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      setError(updateError.message);
    } else {
      setCustomer(data as Customer);
      setForm(data as Customer);
      setEditing(false);
      setSuccess("Customer details updated successfully.");
    }

    setSaving(false);
  }

  async function deleteCustomer() {
    if (!customer) return;

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${customer.first_name} ${customer.last_name}? This cannot be undone.`
    );

    if (!confirmed) return;

    setDeleting(true);
    setError("");

    const { error: deleteError } = await supabase
      .from("customers")
      .delete()
      .eq("id", customer.id);

    if (deleteError) {
      setError(deleteError.message);
      setDeleting(false);
      return;
    }

    router.push("/dashboard/customers");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-24 text-sm text-slate-500">
        <Loader2 size={18} className="animate-spin" />
        Loading customer...
      </div>
    );
  }

  if (!customer || !form) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="font-semibold text-slate-900">Customer unavailable</h2>
        <p className="mt-2 text-sm text-slate-500">
          {error || "This customer could not be found."}
        </p>
        <Link
          href="/dashboard/customers"
          className="mt-5 inline-flex text-sm font-semibold text-emerald-700"
        >
          Back to customers
        </Link>
      </div>
    );
  }

  const displayAddress = [
    customer.street_address,
    customer.suburb,
    customer.state,
    customer.postcode,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/customers"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={17} />
        Back to customers
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-xl font-bold text-emerald-700">
            {customer.first_name[0]}
            {customer.last_name[0]}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {customer.first_name} {customer.last_name}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Customer since{" "}
              {new Date(customer.created_at).toLocaleDateString("en-AU")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {!editing ? (
            <>
              <button
                onClick={() => {
                  setError("");
                  setSuccess("");
                  setEditing(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Pencil size={16} />
                Edit customer
              </button>
              <button
                onClick={deleteCustomer}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                {deleting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}
                Delete
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setForm(customer);
                setEditing(false);
                setError("");
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <X size={16} />
              Cancel editing
            </button>
          )}
        </div>
      </div>

      {success && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
          {success}
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={saveCustomer} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
              <UserRound size={18} className="text-emerald-600" />
              <h2 className="font-semibold text-slate-900">
                Contact information
              </h2>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2">
              <Field label="First name" editing={editing}>
                <input
                  required
                  disabled={!editing}
                  value={form.first_name}
                  onChange={(e) => updateField("first_name", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Last name" editing={editing}>
                <input
                  required
                  disabled={!editing}
                  value={form.last_name}
                  onChange={(e) => updateField("last_name", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Email address" editing={editing}>
                <input
                  type="email"
                  disabled={!editing}
                  value={form.email ?? ""}
                  onChange={(e) => updateField("email", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Phone number" editing={editing}>
                <input
                  disabled={!editing}
                  value={form.phone ?? ""}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
              <Home size={18} className="text-emerald-600" />
              <h2 className="font-semibold text-slate-900">
                Property details
              </h2>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2">
              <Field label="Street address" editing={editing}>
                <input
                  disabled={!editing}
                  value={form.street_address ?? ""}
                  onChange={(e) => updateField("street_address", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Suburb" editing={editing}>
                <input
                  disabled={!editing}
                  value={form.suburb ?? ""}
                  onChange={(e) => updateField("suburb", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="State" editing={editing}>
                <input
                  disabled={!editing}
                  value={form.state ?? ""}
                  onChange={(e) => updateField("state", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Postcode" editing={editing}>
                <input
                  disabled={!editing}
                  value={form.postcode ?? ""}
                  onChange={(e) => updateField("postcode", e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Property type" editing={editing}>
                <select
                  disabled={!editing}
                  value={form.property_type ?? ""}
                  onChange={(e) => updateField("property_type", e.target.value)}
                  className={inputClass}
                >
                  <option value="">Not specified</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Townhouse</option>
                  <option>Unit</option>
                  <option>Office</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Bedrooms" editing={editing}>
                <input
                  type="number"
                  min="0"
                  disabled={!editing}
                  value={form.bedrooms ?? ""}
                  onChange={(e) =>
                    updateField(
                      "bedrooms",
                      e.target.value === "" ? null : Number(e.target.value)
                    )
                  }
                  className={inputClass}
                />
              </Field>
              <Field label="Bathrooms" editing={editing}>
                <input
                  type="number"
                  min="0"
                  disabled={!editing}
                  value={form.bathrooms ?? ""}
                  onChange={(e) =>
                    updateField(
                      "bathrooms",
                      e.target.value === "" ? null : Number(e.target.value)
                    )
                  }
                  className={inputClass}
                />
              </Field>

              <label className="flex items-center gap-3 text-sm text-slate-700 sm:col-span-2">
                <input
                  type="checkbox"
                  disabled={!editing}
                  checked={Boolean(form.pets)}
                  onChange={(e) => updateField("pets", e.target.checked)}
                  className="h-4 w-4 accent-emerald-600"
                />
                Customer has pets
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
              <ClipboardList size={18} className="text-emerald-600" />
              <h2 className="font-semibold text-slate-900">
                Cleaning and access notes
              </h2>
            </div>

            <div className="space-y-5 p-5">
              <Field label="Access instructions" editing={editing}>
                <textarea
                  rows={3}
                  disabled={!editing}
                  value={form.access_instructions ?? ""}
                  onChange={(e) =>
                    updateField("access_instructions", e.target.value)
                  }
                  className={inputClass}
                />
              </Field>
              <Field label="Parking instructions" editing={editing}>
                <textarea
                  rows={3}
                  disabled={!editing}
                  value={form.parking_instructions ?? ""}
                  onChange={(e) =>
                    updateField("parking_instructions", e.target.value)
                  }
                  className={inputClass}
                />
              </Field>
              <Field label="Customer notes" editing={editing}>
                <textarea
                  rows={4}
                  disabled={!editing}
                  value={form.notes ?? ""}
                  onChange={(e) => updateField("notes", e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {editing && (
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Save size={16} />
                )}
                {saving ? "Saving changes..." : "Save changes"}
              </button>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Quick information</h2>
            <div className="mt-5 space-y-4 text-sm">
              <Info icon={<Mail size={17} />} label="Email">
                {customer.email || "Not provided"}
              </Info>
              <Info icon={<Phone size={17} />} label="Phone">
                {customer.phone || "Not provided"}
              </Info>
              <Info icon={<MapPin size={17} />} label="Address">
                {displayAddress || "No address provided"}
              </Info>
              <Info icon={<PawPrint size={17} />} label="Pets">
                {customer.pets ? "Yes" : "No"}
              </Info>
              <Info icon={<CalendarDays size={17} />} label="Customer since">
                {new Date(customer.created_at).toLocaleDateString("en-AU")}
              </Info>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Property summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <SummaryRow
                label="Property"
                value={customer.property_type || "Not specified"}
              />
              <SummaryRow
                label="Bedrooms"
                value={customer.bedrooms?.toString() ?? "—"}
              />
              <SummaryRow
                label="Bathrooms"
                value={customer.bathrooms?.toString() ?? "—"}
              />
            </div>
          </section>
        </aside>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-600";

function Field({
  label,
  editing,
  children,
}: {
  label: string;
  editing: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      {children}
    </label>
  );
}

function Info({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-slate-400">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-0.5 break-words font-medium text-slate-800">
          {children}
        </p>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  );
}

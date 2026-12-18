
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Users,
  Mail,
  Phone,
  MapPin,
  X,
  Loader2,
  UserRound,
  ChevronRight,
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

const emptyForm = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  street_address: "",
  suburb: "",
  state: "SA",
  postcode: "",
  property_type: "House",
  bedrooms: "",
  bathrooms: "",
  pets: false,
  access_instructions: "",
  parking_instructions: "",
  notes: "",
};

export default function CustomersPage() {
  const supabase = createClient();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [suburbFilter, setSuburbFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load customers when the page opens.
  useEffect(() => {
    loadCustomers();
  }, []);

  // Prevent background scrolling while the modal is open.
  useEffect(() => {
    if (!showForm) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape" && !saving) {
        setShowForm(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showForm, saving]);

  async function loadCustomers() {
    setLoading(true);
    setError("");

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    console.log("Logged in user:", user?.id);
    console.log("Authentication error:", authError);

    if (authError || !user) {
      setError("Your session has expired. Please log in again.");
      setLoading(false);
      return;
    }

    const { data: membership, error: membershipError } = await supabase
      .from("business_members")
      .select("business_id")
      .eq("user_id", user.id)
      .limit(1)
      .maybeSingle();

    console.log("Membership result:", membership);
    console.log("Membership error:", membershipError);

    if (membershipError) {
      setError(`Membership error: ${membershipError.message}`);
      setLoading(false);
      return;
    }

    if (!membership) {
      setError("No business membership was returned for your account.");
      setLoading(false);
      return;
    }

    const { data, error: customerError } = await supabase
      .from("customers")
      .select("*")
      .eq("business_id", membership.business_id)
      .order("created_at", { ascending: false });

    console.log("Customer records:", data);
    console.log("Customer query error:", customerError);

    if (customerError) {
      setError(customerError.message);
    } else {
      setCustomers((data ?? []) as Customer[]);
    }

    setLoading(false);
  }

  async function addCustomer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      setError("Please log in again.");
      setSaving(false);
      return;
    }

    const { data: membership, error: membershipError } = await supabase
      .from("business_members")
      .select("business_id")
      .eq("user_id", user.id)
      .limit(1)
      .maybeSingle();

    console.log("Add customer membership:", membership);
    console.log("Add customer membership error:", membershipError);

    if (membershipError || !membership) {
      setError(
        membershipError?.message || "Could not find your business."
      );
      setSaving(false);
      return;
    }

    const { data, error: insertError } = await supabase
      .from("customers")
      .insert({
        business_id: membership.business_id,
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim() || null,
        phone: form.phone.trim() || null,
        street_address: form.street_address.trim() || null,
        suburb: form.suburb.trim() || null,
        state: form.state.trim() || null,
        postcode: form.postcode.trim() || null,
        property_type: form.property_type || null,
        bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
        bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
        pets: form.pets,
        access_instructions: form.access_instructions.trim() || null,
        parking_instructions: form.parking_instructions.trim() || null,
        notes: form.notes.trim() || null,
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setSaving(false);
      return;
    }

    setCustomers((previous) => [data as Customer, ...previous]);
    setForm(emptyForm);
    setShowForm(false);
    setSuccess("Customer added successfully.");
    setSaving(false);
  }

  const suburbs = useMemo(
    () =>
      [
        ...new Set(
          customers.map((c) => c.suburb).filter(Boolean) as string[]
        ),
      ].sort(),
    [customers]
  );

  const filteredCustomers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return customers.filter((customer) => {
      const fullName =
        `${customer.first_name} ${customer.last_name}`.toLowerCase();

      const matchesSearch =
        !query ||
        fullName.includes(query) ||
        (customer.email ?? "").toLowerCase().includes(query) ||
        (customer.phone ?? "").toLowerCase().includes(query) ||
        (customer.suburb ?? "").toLowerCase().includes(query);

      const matchesSuburb =
        suburbFilter === "all" || customer.suburb === suburbFilter;

      return matchesSearch && matchesSuburb;
    });
  }, [customers, search, suburbFilter]);

  function updateForm(
    field: keyof typeof emptyForm,
    value: string | boolean
  ) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Customers
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your cleaning clients and their property details.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setSuccess("");
            setShowForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add customer
        </button>
      </div>

      {/* Success message */}
      {success && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {success}
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-700">
              <Users size={21} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Total customers</p>
              <p className="text-2xl font-bold text-slate-900">
                {customers.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
              <MapPin size={21} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Suburbs covered</p>
              <p className="text-2xl font-bold text-slate-900">
                {suburbs.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer list */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <select
            value={suburbFilter}
            onChange={(e) => setSuburbFilter(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-500"
          >
            <option value="all">All suburbs</option>
            {suburbs.map((suburb) => (
              <option key={suburb} value={suburb}>
                {suburb}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-sm text-slate-500">
            <Loader2 className="animate-spin" size={18} />
            Loading customers...
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <UserRound size={23} />
            </div>

            <h3 className="font-semibold text-slate-900">
              {customers.length === 0
                ? "No customers yet"
                : "No customers found"}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {customers.length === 0
                ? "Add your first customer to get started."
                : "Try changing your search or suburb filter."}
            </p>

            {customers.length === 0 && (
              <button
                onClick={() => setShowForm(true)}
                className="mt-5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Add your first customer
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="hidden grid-cols-[1.5fr_1fr_1fr_40px] gap-4 border-b border-slate-100 bg-slate-50 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
              <span>Customer</span>
              <span>Contact</span>
              <span>Location</span>
              <span />
            </div>

            <div className="divide-y divide-slate-100">
              {filteredCustomers.map((customer) => (
                <Link
                  key={customer.id}
                  href={`/dashboard/customers/${customer.id}`}
                  className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition hover:bg-slate-50 md:grid-cols-[1.5fr_1fr_1fr_40px] md:gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-700">
                      {customer.first_name[0]}
                      {customer.last_name[0]}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {customer.first_name} {customer.last_name}
                      </p>

                      <p className="text-xs text-slate-500">
                        Added{" "}
                        {new Date(customer.created_at).toLocaleDateString(
                          "en-AU"
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-slate-500">
                    {customer.email && (
                      <p className="flex items-center gap-2 truncate">
                        <Mail size={13} />
                        {customer.email}
                      </p>
                    )}

                    {customer.phone && (
                      <p className="flex items-center gap-2">
                        <Phone size={13} />
                        {customer.phone}
                      </p>
                    )}

                    {!customer.email &&
                      !customer.phone &&
                      "No contact details"}
                  </div>

                  <div className="text-xs text-slate-500">
                    {customer.suburb || "No suburb"}
                    {customer.state ? `, ${customer.state}` : ""}
                  </div>

                  <div className="hidden justify-end text-slate-400 md:flex">
                    <ChevronRight size={18} />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>
      </div>

      {/* Add customer modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !saving) {
              setShowForm(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-customer-title"
            className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Modal header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h2
                  id="add-customer-title"
                  className="text-lg font-bold text-slate-900"
                >
                  Add customer
                </h2>

                <p className="mt-0.5 text-xs text-slate-500">
                  Add contact and property information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => !saving && setShowForm(false)}
                disabled={saving}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={addCustomer}
              className="flex min-h-0 flex-1 flex-col"
            >
              {/* Scrollable form content */}
              <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
                {/* Contact information */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Contact information
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <FormField label="First name" required>
                      <input
                        required
                        value={form.first_name}
                        onChange={(e) =>
                          updateForm("first_name", e.target.value)
                        }
                        className={inputClass}
                        placeholder="First name"
                      />
                    </FormField>

                    <FormField label="Last name" required>
                      <input
                        required
                        value={form.last_name}
                        onChange={(e) =>
                          updateForm("last_name", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Last name"
                      />
                    </FormField>

                    <FormField label="Email address">
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          updateForm("email", e.target.value)
                        }
                        className={inputClass}
                        placeholder="customer@example.com"
                      />
                    </FormField>

                    <FormField label="Phone number">
                      <input
                        value={form.phone}
                        onChange={(e) =>
                          updateForm("phone", e.target.value)
                        }
                        className={inputClass}
                        placeholder="04XX XXX XXX"
                      />
                    </FormField>
                  </div>
                </section>

                <div className="border-t border-slate-100" />

                {/* Property details */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Property details
                  </h3>

                  <FormField label="Street address">
                    <input
                      value={form.street_address}
                      onChange={(e) =>
                        updateForm("street_address", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Street address"
                    />
                  </FormField>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <FormField label="Suburb">
                      <input
                        value={form.suburb}
                        onChange={(e) =>
                          updateForm("suburb", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Suburb"
                      />
                    </FormField>

                    <FormField label="State">
                      <input
                        value={form.state}
                        onChange={(e) =>
                          updateForm("state", e.target.value)
                        }
                        className={inputClass}
                        placeholder="SA"
                      />
                    </FormField>

                    <FormField label="Postcode">
                      <input
                        value={form.postcode}
                        onChange={(e) =>
                          updateForm("postcode", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Postcode"
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <FormField label="Property type">
                      <select
                        value={form.property_type}
                        onChange={(e) =>
                          updateForm("property_type", e.target.value)
                        }
                        className={inputClass}
                      >
                        <option>House</option>
                        <option>Apartment</option>
                        <option>Townhouse</option>
                        <option>Unit</option>
                        <option>Office</option>
                        <option>Other</option>
                      </select>
                    </FormField>

                    <FormField label="Bedrooms">
                      <input
                        type="number"
                        min="0"
                        value={form.bedrooms}
                        onChange={(e) =>
                          updateForm("bedrooms", e.target.value)
                        }
                        className={inputClass}
                        placeholder="0"
                      />
                    </FormField>

                    <FormField label="Bathrooms">
                      <input
                        type="number"
                        min="0"
                        value={form.bathrooms}
                        onChange={(e) =>
                          updateForm("bathrooms", e.target.value)
                        }
                        className={inputClass}
                        placeholder="0"
                      />
                    </FormField>
                  </div>

                  <label className="flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={form.pets}
                      onChange={(e) =>
                        updateForm("pets", e.target.checked)
                      }
                      className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
                    />
                    Customer has pets
                  </label>
                </section>

                <div className="border-t border-slate-100" />

                {/* Cleaning and access */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Cleaning and access
                  </h3>

                  <FormField label="Access instructions">
                    <textarea
                      rows={2}
                      value={form.access_instructions}
                      onChange={(e) =>
                        updateForm("access_instructions", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Keys, lockbox codes, entry instructions..."
                    />
                  </FormField>

                  <FormField label="Parking instructions">
                    <textarea
                      rows={2}
                      value={form.parking_instructions}
                      onChange={(e) =>
                        updateForm("parking_instructions", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Where cleaners should park..."
                    />
                  </FormField>

                  <FormField label="Customer notes">
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) =>
                        updateForm("notes", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Cleaning preferences, special requests..."
                    />
                  </FormField>
                </section>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </p>
                )}
              </div>

              {/* Fixed modal footer */}
              <div className="flex shrink-0 flex-col-reverse gap-2 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                >
                  {saving && (
                    <Loader2 size={16} className="animate-spin" />
                  )}
                  {saving ? "Saving..." : "Save customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-medium text-slate-600">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}

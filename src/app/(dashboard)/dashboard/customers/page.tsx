
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Users,
  Mail,
  Phone,
  MapPin,
  X,
  UserRound,
  ArrowUpRight,
} from "lucide-react";

type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  suburb: string;
  createdAt: string;
};

const initialCustomers: Customer[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    email: "sarah@example.com",
    phone: "0412 345 678",
    suburb: "Adelaide, SA",
    createdAt: "15 Dec 2026",
  },
  {
    id: 2,
    name: "James Wilson",
    email: "james@example.com",
    phone: "0423 456 789",
    suburb: "Unley, SA",
    createdAt: "12 Dec 2026",
  },
  {
    id: 3,
    name: "Emily Thompson",
    email: "emily@example.com",
    phone: "0434 567 890",
    suburb: "Burnside, SA",
    createdAt: "10 Dec 2026",
  },
  {
    id: 4,
    name: "Michael Brown",
    email: "michael@example.com",
    phone: "0445 678 901",
    suburb: "Mount Barker, SA",
    createdAt: "08 Dec 2026",
  },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
  });

  const filteredCustomers = useMemo(() => {
    const query = search.toLowerCase();

    return customers.filter((customer) =>
      [
        customer.name,
        customer.email,
        customer.phone,
        customer.suburb,
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [customers, search]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newCustomer: Customer = {
      id: Date.now(),
      ...form,
      createdAt: new Intl.DateTimeFormat("en-AU", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date()),
    };

    setCustomers((previous) => [newCustomer, ...previous]);
    setForm({ name: "", email: "", phone: "", suburb: "" });
    setIsModalOpen(false);
  }

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Customers
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your cleaning customers and their contact details.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700"
        >
          <Plus size={17} />
          Add customer
        </button>
      </div>

      {/* Customer summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total customers
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">
                {customers.length}
              </p>
            </div>
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
              <Users size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Matching results
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">
                {filteredCustomers.length}
              </p>
            </div>
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <UserRound size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Customer table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              All customers
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A list of everyone in your customer database.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
        </div>

        {filteredCustomers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Customer</th>
                  <th className="px-6 py-4 font-medium">Phone</th>
                  <th className="px-6 py-4 font-medium">Location</th>
                  <th className="px-6 py-4 font-medium">Date added</th>
                  <th className="px-6 py-4 font-medium"></th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="transition hover:bg-slate-50/70"
                  >
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-700">
                          {getInitials(customer.name)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">
                            {customer.name}
                          </p>
                          <p className="mt-0.5 text-slate-500">
                            {customer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-2">
                        <Phone size={14} className="text-slate-400" />
                        {customer.phone}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={14} className="text-slate-400" />
                        {customer.suburb}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                      {customer.createdAt}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <button
                        type="button"
                        title={`Customer: ${customer.name}`}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                      >
                        <ArrowUpRight size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="rounded-full bg-slate-100 p-4">
              <Users size={26} className="text-slate-400" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">
              No customers found
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500">
              {search
                ? "Try changing your search or clearing the search field."
                : "Add your first customer to start building your database."}
            </p>
            {!search && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-800"
              >
                <Plus size={16} />
                Add your first customer
              </button>
            )}
          </div>
        )}

        <div className="border-t border-slate-200 px-6 py-4">
          <p className="text-xs text-slate-500">
            Showing {filteredCustomers.length} of {customers.length} customers
          </p>
        </div>
      </div>

      {/* Add customer modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-modal-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2
                  id="customer-modal-title"
                  className="text-lg font-semibold text-slate-900"
                >
                  Add customer
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the customer's contact information.
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Full name *
                </label>
                <input
                  required
                  autoFocus
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Sarah Mitchell"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email address *
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="sarah@example.com"
                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Phone number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="04XX XXX XXX"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Suburb / Location
                </label>
                <input
                  value={form.suburb}
                  onChange={(e) =>
                    setForm({ ...form, suburb: e.target.value })
                  }
                  placeholder="e.g. Adelaide, SA"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
                >
                  <Plus size={16} />
                  Save customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

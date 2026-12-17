
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  Plus,
  Receipt,
  Sparkles,
  UserRound,
  X,
  Pencil,
  Home,
  PawPrint,
  Car,
  ClipboardList,
} from "lucide-react";

const customer = {
  id: "1",
  firstName: "Sarah",
  lastName: "Mitchell",
  email: "sarah.mitchell@example.com",
  phone: "0412 345 678",
  status: "Active",
  joined: "15 December 2026",
  address: "24 Example Street",
  suburb: "Unley",
  state: "SA",
  postcode: "5061",
  property: "House",
  bedrooms: 3,
  bathrooms: 2,
  pets: "One dog",
  access: "Key safe located near the front door.",
  parking: "Driveway parking available.",
  notes: "Prefers environmentally friendly cleaning products. Please pay attention to kitchen surfaces and bathroom mirrors.",
};

const quotes = [
  { id: "CQ-001", date: "12 Dec 2026", service: "Regular house cleaning", amount: 350, status: "Accepted" },
  { id: "CQ-002", date: "14 Dec 2026", service: "Deep cleaning", amount: 450, status: "Sent" },
  { id: "CQ-003", date: "15 Dec 2026", service: "End of lease cleaning", amount: 280, status: "Declined" },
];

const invoices = [
  { id: "INV-001", date: "13 Dec 2026", due: "20 Dec 2026", amount: 350, status: "Paid" },
  { id: "INV-002", date: "16 Dec 2026", due: "23 Dec 2026", amount: 450, status: "Unpaid" },
];

const activities = [
  { title: "Invoice created", description: "Invoice INV-002 was generated.", date: "16 Dec 2026", icon: Receipt },
  { title: "Quote sent", description: "Quote CQ-002 was sent to Sarah.", date: "14 Dec 2026", icon: Mail },
  { title: "Quote accepted", description: "Sarah accepted quote CQ-001.", date: "12 Dec 2026", icon: CheckCircle2 },
  { title: "Customer created", description: "Sarah was added to your customers.", date: "15 Dec 2026", icon: UserRound },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(amount);
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Accepted: "bg-emerald-50 text-emerald-700",
    Paid: "bg-emerald-50 text-emerald-700",
    Sent: "bg-blue-50 text-blue-700",
    Unpaid: "bg-amber-50 text-amber-700",
    Declined: "bg-red-50 text-red-700",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="font-semibold text-slate-900">{title}</h2>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export default function CustomerProfilePage() {
  const params = useParams();
  const [showNotes, setShowNotes] = useState(false);
  const [editing, setEditing] = useState(false);

  // Demo profile: replace with a Supabase lookup using params.id later.
  const customerId = String(params.id);

  if (customerId !== customer.id) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
        <UserRound className="mx-auto text-slate-400" size={32} />
        <h2 className="mt-4 font-semibold text-slate-900">Customer not found</h2>
        <p className="mt-1 text-sm text-slate-500">This demo currently contains one customer profile.</p>
        <Link href="/dashboard/customers" className="mt-5 inline-flex text-sm font-medium text-emerald-700">
          Back to customers
        </Link>
      </div>
    );
  }

  const totalInvoiced = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const outstanding = invoices
    .filter((invoice) => invoice.status === "Unpaid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <div className="space-y-7 pb-10">
      {/* Breadcrumb */}
      <Link
        href="/dashboard/customers"
        className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to customers
      </Link>

      {/* Customer header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-xl font-semibold text-emerald-700">
            SM
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                {customer.firstName} {customer.lastName}
              </h1>
              <StatusBadge status={customer.status} />
            </div>
            <p className="mt-1 text-sm text-slate-500">{customer.email}</p>
            <p className="mt-1 text-xs text-slate-400">Customer since {customer.joined}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil size={16} />
            Edit customer
          </button>
          <Link
            href="/dashboard/quotes/new"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
          >
            <Plus size={17} />
            Create quote
          </Link>
          <button
            title="More actions"
            className="rounded-lg border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
          >
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total quotes", value: "3", detail: "All time", icon: FileText, color: "bg-blue-50 text-blue-600" },
          { label: "Accepted quotes", value: "1", detail: "33% acceptance", icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
          { label: "Outstanding", value: formatCurrency(outstanding), detail: "Unpaid invoices", icon: Clock3, color: "bg-amber-50 text-amber-600" },
          { label: "Total invoiced", value: formatCurrency(totalInvoiced), detail: "All time", icon: Receipt, color: "bg-violet-50 text-violet-600" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <div className={`rounded-lg p-2.5 ${stat.color}`}>
                <stat.icon size={19} />
              </div>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">{stat.value}</p>
            <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          {/* Contact information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <SectionHeading title="Contact information" description="Customer details and service address" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <div className="rounded-lg bg-slate-100 p-2.5 text-slate-500"><Mail size={18} /></div>
                <div>
                  <p className="text-xs text-slate-400">Email address</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{customer.email}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="rounded-lg bg-slate-100 p-2.5 text-slate-500"><Phone size={18} /></div>
                <div>
                  <p className="text-xs text-slate-400">Phone number</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{customer.phone}</p>
                </div>
              </div>
              <div className="flex gap-3 sm:col-span-2">
                <div className="rounded-lg bg-slate-100 p-2.5 text-slate-500"><MapPin size={18} /></div>
                <div>
                  <p className="text-xs text-slate-400">Service address</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {customer.address}, {customer.suburb}, {customer.state} {customer.postcode}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Cleaning preferences */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <SectionHeading title="Cleaning preferences" description="Property information and access requirements" />
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
              <div className="flex gap-3">
                <Home size={19} className="shrink-0 text-slate-400" />
                <div><p className="text-xs text-slate-400">Property type</p><p className="mt-1 text-sm font-medium text-slate-800">{customer.property}</p></div>
              </div>
              <div className="flex gap-3">
                <UserRound size={19} className="shrink-0 text-slate-400" />
                <div><p className="text-xs text-slate-400">Bedrooms</p><p className="mt-1 text-sm font-medium text-slate-800">{customer.bedrooms}</p></div>
              </div>
              <div className="flex gap-3">
                <Sparkles size={19} className="shrink-0 text-slate-400" />
                <div><p className="text-xs text-slate-400">Bathrooms</p><p className="mt-1 text-sm font-medium text-slate-800">{customer.bathrooms}</p></div>
              </div>
              <div className="flex gap-3">
                <PawPrint size={19} className="shrink-0 text-slate-400" />
                <div><p className="text-xs text-slate-400">Pets</p><p className="mt-1 text-sm font-medium text-slate-800">{customer.pets}</p></div>
              </div>
              <div className="flex gap-3">
                <Car size={19} className="shrink-0 text-slate-400" />
                <div><p className="text-xs text-slate-400">Parking</p><p className="mt-1 text-sm font-medium text-slate-800">{customer.parking}</p></div>
              </div>
              <div className="flex gap-3">
                <ClipboardList size={19} className="shrink-0 text-slate-400" />
                <div><p className="text-xs text-slate-400">Access</p><p className="mt-1 text-sm font-medium text-slate-800">{customer.access}</p></div>
              </div>
            </div>
          </section>

          {/* Notes */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-slate-900">Customer notes</h2>
                <p className="mt-1 text-sm text-slate-500">Important details for your cleaning team.</p>
              </div>
              <button onClick={() => setShowNotes(!showNotes)} className="text-sm font-medium text-emerald-700 hover:text-emerald-800">
                {showNotes ? "Hide" : "View notes"}
              </button>
            </div>
            {showNotes && (
              <div className="mt-4 rounded-lg bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                {customer.notes}
              </div>
            )}
          </section>

          {/* Quote history */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="p-5 sm:p-6">
              <SectionHeading
                title="Quote history"
                description="Quotes created for this customer"
                action={<Link href="/dashboard/quotes" className="text-sm font-medium text-emerald-700 hover:text-emerald-800">View all</Link>}
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="px-6 py-3 font-medium">Quote</th>
                    <th className="px-6 py-3 font-medium">Service</th>
                    <th className="px-6 py-3 font-medium">Date</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quotes.map((quote) => (
                    <tr key={quote.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">{quote.id}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">{quote.service}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">{quote.date}</td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">{formatCurrency(quote.amount)}</td>
                      <td className="whitespace-nowrap px-6 py-4"><StatusBadge status={quote.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Invoice history */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="p-5 sm:p-6">
              <SectionHeading
                title="Invoice history"
                description="Invoices and payment status"
                action={<Link href="/dashboard/invoices" className="text-sm font-medium text-emerald-700 hover:text-emerald-800">View all</Link>}
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="px-6 py-3 font-medium">Invoice</th>
                    <th className="px-6 py-3 font-medium">Issued</th>
                    <th className="px-6 py-3 font-medium">Due date</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900">{invoice.id}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">{invoice.date}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-500">{invoice.due}</td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">{formatCurrency(invoice.amount)}</td>
                      <td className="whitespace-nowrap px-6 py-4"><StatusBadge status={invoice.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Activity sidebar */}
        <aside className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <SectionHeading title="Recent activity" description="Latest customer interactions" />
            <div className="space-y-6">
              {activities.map((activity, index) => (
                <div key={activity.title} className="flex gap-3">
                  <div className="relative">
                    <div className="rounded-full bg-slate-100 p-2 text-slate-500">
                      <activity.icon size={16} />
                    </div>
                    {index !== activities.length - 1 && (
                      <div className="absolute left-1/2 top-10 h-6 w-px -translate-x-1/2 bg-slate-200" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800">{activity.title}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{activity.description}</p>
                    <p className="mt-1 text-xs text-slate-400">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Customer since</h2>
            <div className="mt-4 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-600"><CalendarDays size={19} /></div>
              <div>
                <p className="text-sm font-medium text-slate-800">15 December 2026</p>
                <p className="mt-1 text-xs text-slate-500">Customer registration date</p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-5">
            <div className="flex items-center gap-2 text-emerald-800">
              <Sparkles size={18} />
              <h2 className="text-sm font-semibold">Quick action</h2>
            </div>
            <p className="mt-2 text-sm leading-6 text-emerald-800/80">
              Ready to prepare a new cleaning estimate for Sarah?
            </p>
            <Link href="/dashboard/quotes/new" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">
              Create a quote <ArrowUpRight size={16} />
            </Link>
          </section>
        </aside>
      </div>

      {/* Demo edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-900">Edit customer</h2>
              <button onClick={() => setEditing(false)} aria-label="Close" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <X size={19} />
              </button>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              The edit form will be connected to the customer database in the next development stage. The details displayed here are currently demo data.
            </p>
            <button onClick={() => setEditing(false)} className="mt-5 w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

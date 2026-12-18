
import Link from "next/link";
import {
  FileText,
  Receipt,
  Users,
  CircleDollarSign,
  ArrowUpRight,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

const stats = [
  {
    title: "Outstanding quotes",
    value: "8",
    detail: "Awaiting customer response",
    icon: FileText,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Accepted quotes",
    value: "12",
    detail: "Ready to invoice",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Unpaid invoices",
    value: "5",
    detail: "Awaiting payment",
    icon: Receipt,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Revenue this month",
    value: "$4,850",
    detail: "AUD · Demo data",
    icon: CircleDollarSign,
    color: "bg-purple-50 text-purple-600",
  },
];

const quotes = [
  { id: "Q-2026-014", customer: "Sarah Mitchell", service: "Deep house clean", date: "16 Dec 2026", amount: "$285.00", status: "Sent" },
  { id: "Q-2026-013", customer: "James Wilson", service: "Regular house clean", date: "15 Dec 2026", amount: "$145.00", status: "Accepted" },
  { id: "Q-2026-012", customer: "Emma Thompson", service: "End of lease clean", date: "14 Dec 2026", amount: "$520.00", status: "Pending" },
  { id: "Q-2026-011", customer: "Michael Brown", service: "Deep house clean", date: "12 Dec 2026", amount: "$340.00", status: "Declined" },
];

const invoices = [
  { id: "INV-2026-008", customer: "James Wilson", due: "18 Dec 2026", amount: "$145.00", status: "Paid" },
  { id: "INV-2026-007", customer: "Sarah Mitchell", due: "19 Dec 2026", amount: "$285.00", status: "Unpaid" },
  { id: "INV-2026-006", customer: "Emma Thompson", due: "20 Dec 2026", amount: "$520.00", status: "Overdue" },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Sent: "bg-blue-50 text-blue-700",
    Accepted: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Declined: "bg-rose-50 text-rose-700",
    Paid: "bg-emerald-50 text-emerald-700",
    Unpaid: "bg-amber-50 text-amber-700",
    Overdue: "bg-rose-50 text-rose-700",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] ?? "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Welcome */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Good to see you!
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening with your cleaning business.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/customers"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <Users size={17} />
            Add customer
          </Link>

          <Link
            href="/quotes"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
          >
            <Plus size={18} />
            Create quote
          </Link>
        </div>
      </section>

      {/* Demo notice */}
      <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <AlertCircle size={17} />
        You're viewing sample dashboard data. Database integration comes next.
      </div>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>
              <div className={`rounded-xl p-2.5 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>

            <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
              {stat.value}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              {stat.detail}
            </p>
          </div>
        ))}
      </section>

      {/* Main content */}
      <section className="grid gap-6 xl:grid-cols-3">

        {/* Quotes table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h3 className="font-bold text-slate-900">Recent quotes</h3>
              <p className="mt-1 text-xs text-slate-400">
                Your latest customer quotations
              </p>
            </div>
            <Link href="/quotes" className="flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
              View all <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Amount</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quotes.map((quote) => (
                  <tr key={quote.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{quote.customer}</p>
                      <p className="mt-1 text-xs text-slate-400">{quote.id} · {quote.service}</p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-slate-500">{quote.date}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">{quote.amount}</td>
                    <td className="px-5 py-4"><StatusBadge status={quote.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick actions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">Quick actions</h3>
          <p className="mt-1 text-xs text-slate-400">
            Manage your daily business tasks
          </p>

          <div className="mt-6 space-y-3">
            <Link href="/quotes" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-emerald-300 hover:bg-emerald-50">
              <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-600">
                <FileText size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">Create a quote</p>
                <p className="mt-1 text-xs text-slate-400">Prepare a customer estimate</p>
              </div>
              <ArrowUpRight size={17} className="text-slate-400" />
            </Link>

            <Link href="/dashboard/customers" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50">
              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <Users size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">Add customer</p>
                <p className="mt-1 text-xs text-slate-400">Save customer details</p>
              </div>
              <ArrowUpRight size={17} className="text-slate-400" />
            </Link>

            <Link href="/invoices" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-purple-300 hover:bg-purple-50">
              <div className="rounded-lg bg-purple-50 p-2.5 text-purple-600">
                <Receipt size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">View invoices</p>
                <p className="mt-1 text-xs text-slate-400">Track customer payments</p>
              </div>
              <ArrowUpRight size={17} className="text-slate-400" />
            </Link>
          </div>

          <div className="mt-6 rounded-xl bg-[#111C2E] p-4 text-white">
            <div className="flex items-center gap-2">
              <CalendarDays size={17} className="text-emerald-400" />
              <p className="text-sm font-semibold">Keep things organised</p>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              Keep your quotes and invoices in one place with BookMyClean.
            </p>
          </div>
        </div>
      </section>

      {/* Invoices */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h3 className="font-bold text-slate-900">Recent invoices</h3>
            <p className="mt-1 text-xs text-slate-400">
              Monitor outstanding customer payments
            </p>
          </div>
          <Link href="/invoices" className="flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700">
            View all <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-4 font-semibold">Invoice</th>
                <th className="px-5 py-4 font-semibold">Customer</th>
                <th className="px-5 py-4 font-semibold">Due date</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-slate-800">{invoice.id}</td>
                  <td className="px-5 py-4 text-slate-600">{invoice.customer}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">{invoice.due}</td>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">{invoice.amount}</td>
                  <td className="px-5 py-4"><StatusBadge status={invoice.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row">
        <p>© 2026 Bookmyclean. Built for Australian cleaning businesses.</p>
        <p>All amounts displayed in AUD.</p>
      </footer>
    </div>
  );
}

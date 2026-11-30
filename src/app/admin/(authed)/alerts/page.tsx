import prisma from "@/lib/prisma";
import { BellRing } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminAlertsPage() {
  const alerts = await prisma.listingAlert.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-off-white">Listing alerts</h1>
        <p className="mt-1 text-sm text-muted">
          {alerts.length} {alerts.length === 1 ? "person" : "people"} asked to be told when something new lists.
          When you publish a listing, email this list first — they are your warmest audience.
        </p>
      </div>

      {alerts.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-border rounded-lg py-16 text-center">
          <BellRing size={22} strokeWidth={1.5} className="text-muted mb-3" />
          <p className="text-sm text-muted">No signups yet — the notify-me strip sits at the bottom of the portfolio page.</p>
        </div>
      ) : (
        <div className="border border-border rounded-lg overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border bg-surface-2">
                <th className="text-left font-medium text-muted px-4 py-3">Email</th>
                <th className="text-left font-medium text-muted px-4 py-3">Interest</th>
                <th className="text-left font-medium text-muted px-4 py-3 hidden sm:table-cell">Signed up</th>
                <th className="text-left font-medium text-muted px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((a) => (
                <tr key={a.id} className="border-b border-border/50 last:border-0">
                  <td className="px-4 py-3 text-off-white">{a.email}</td>
                  <td className="px-4 py-3 capitalize text-muted">{a.interest}</td>
                  <td className="px-4 py-3 text-muted hidden sm:table-cell">
                    {a.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${a.active ? "bg-emerald-50 text-emerald-700" : "bg-surface-2 text-muted"}`}>
                      {a.active ? "Active" : "Unsubscribed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

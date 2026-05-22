import { listCustomers } from "@/lib/db/users";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";

export default async function AdminCustomersPage() {
  const customers = await listCustomers();

  return (
    <>
      <AdminPageHeader
        title="Customers"
        description={`${customers.length} registered users`}
      />

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Joined</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer._id} className="border-b border-stone-50">
                  <td className="px-4 py-3 font-medium text-stone-800">
                    {customer.name}
                  </td>
                  <td className="px-4 py-3 text-stone-600">{customer.email}</td>
                  <td className="px-4 py-3 text-stone-600">
                    {customer.phone ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        customer.role === "admin"
                          ? "text-[#b76e79]"
                          : "text-stone-600"
                      }
                    >
                      {customer.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-stone-500">
                    {new Date(customer.createdAt).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {customers.length === 0 ? (
          <p className="p-8 text-center text-sm text-stone-500">
            No customers registered yet
          </p>
        ) : null}
      </div>
    </>
  );
}

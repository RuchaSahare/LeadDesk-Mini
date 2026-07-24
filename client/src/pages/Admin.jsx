import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";

const Admin = () => {
  const {
    leads,
    fetchLeads,
    updateLeadStatus,
  } = useAppContext();

  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchLeads(search);
  }, [search]);

  return (
    <div className="py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full md:w-80 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Name</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Budget</th>
              <th className="border p-3">Message</th>
              <th className="border p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {leads.length > 0 ? (
              leads.map((lead) => (
                <tr key={lead._id}>
                  <td className="border p-3">
                    {lead.name}
                  </td>

                  <td className="border p-3">
                    {lead.email}
                  </td>

                  <td className="border p-3">
                    ₹{lead.budget}
                  </td>

                  <td className="border p-3">
                    {lead.message}
                  </td>

                  <td className="border p-3">
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateLeadStatus(
                          lead._id,
                          e.target.value
                        )
                      }
                      className="border rounded px-2 py-1"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 text-gray-500"
                >
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
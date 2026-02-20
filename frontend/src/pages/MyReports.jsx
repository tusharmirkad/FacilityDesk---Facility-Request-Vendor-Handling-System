import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import useApi from "../utils/api";

const MyRequests = () => {
  const api = useApi();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const statusColor = {
    Pending: "bg-yellow-500",
    Assigned: "bg-blue-500",
    "In Progress": "bg-purple-500",
    Completed: "bg-green-600",
  };

  const getImageUrl = (url) => {
    if (!url) return null;
    return url
      .replace("http//", "http://")
      .replace("https//", "https://");
  };

  useEffect(() => {
    const fetchMyRequests = async () => {
      try {
        const res = await api.get("/api/requests/me");
        setRequests(res.data.data || []);
      } catch (err) {
        console.error("Fetch my requests error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMyRequests();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
            My Facility Requests
          </h1>

          {loading ? (
            <p className="text-center text-gray-600">Loading...</p>
          ) : requests.length === 0 ? (
            <p className="text-center text-gray-600">
              You haven’t submitted any facility requests yet.
            </p>
          ) : (
            <>
              {/* ================= DESKTOP TABLE ================= */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead className="bg-green-700 text-white">
                    <tr>
                      <th className="p-3 border">Request</th>
                      <th className="p-3 border">Title</th>
                      <th className="p-3 border">Category</th>
                      <th className="p-3 border">Priority</th>
                      <th className="p-3 border">Status</th>
                      <th className="p-3 border">Location</th>
                      <th className="p-3 border">Created At</th>
                    </tr>
                  </thead>

                  <tbody>
                    {requests.map((r) => (
                      <tr key={r._id} className="text-center">
                        {/* Request ID + Image */}
                        <td className="p-3 border">
                          <div className="flex items-center gap-3 justify-center">
                            {r.imageUrl && (
                              <img
                                src={getImageUrl(r.imageUrl)}
                                alt="request"
                                className="w-12 h-12 object-cover rounded-md border cursor-pointer"
                                onClick={() =>
                                  window.open(getImageUrl(r.imageUrl), "_blank")
                                }
                              />
                            )}
                            <span className="text-xs break-all">
                              {r._id}
                            </span>
                          </div>
                        </td>

                        <td className="p-3 border">{r.title}</td>

                        <td className="p-3 border">{r.category}</td>

                        <td className="p-3 border">
                          <span
                            className={`px-2 py-1 rounded-md text-white text-sm ${
                              r.priority === "High"
                                ? "bg-red-500"
                                : r.priority === "Medium"
                                ? "bg-orange-500"
                                : "bg-green-500"
                            }`}
                          >
                            {r.priority}
                          </span>
                        </td>

                        <td className="p-3 border">
                          <span
                            className={`px-3 py-1 rounded-md text-white text-sm ${statusColor[r.status]}`}
                          >
                            {r.status}
                          </span>
                        </td>

                        <td className="p-3 border">
                          {r.location?.building || "N/A"}
                        </td>

                        <td className="p-3 border">
                          {new Date(r.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ================= MOBILE VIEW ================= */}
              <div className="md:hidden space-y-6">
                {requests.map((r) => (
                  <div
                    key={r._id}
                    className="bg-white border rounded-lg p-4 shadow"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      {r.imageUrl && (
                        <img
                          src={getImageUrl(r.imageUrl)}
                          alt="request"
                          className="w-16 h-16 object-cover rounded-md border cursor-pointer"
                          onClick={() =>
                            window.open(getImageUrl(r.imageUrl), "_blank")
                          }
                        />
                      )}
                      <p className="text-sm break-all">
                        <b>Request ID:</b> {r._id}
                      </p>
                    </div>

                    <p><b>Title:</b> {r.title}</p>
                    <p><b>Category:</b> {r.category}</p>

                    <p>
                      <b>Priority:</b>{" "}
                      <span
                        className={`px-2 py-1 rounded text-white ${
                          r.priority === "High"
                            ? "bg-red-500"
                            : r.priority === "Medium"
                            ? "bg-orange-500"
                            : "bg-green-500"
                        }`}
                      >
                        {r.priority}
                      </span>
                    </p>

                    <p>
                      <b>Status:</b>{" "}
                      <span
                        className={`px-2 py-1 rounded text-white ${statusColor[r.status]}`}
                      >
                        {r.status}
                      </span>
                    </p>

                    <p>
                      <b>Location:</b> {r.location?.building || "N/A"}
                    </p>

                    <p>
                      <b>Created:</b>{" "}
                      {new Date(r.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default MyRequests;

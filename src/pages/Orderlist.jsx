import React, { useEffect, useState } from "react";
import axios from "axios";

const Orderlist = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDropdown, setOpenDropdown] = useState(null); // track open dropdown

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://server-mk5u.onrender.com/api/orders");
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error fetching orders:", error);
      alert(error.response?.data?.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) return alert("Invalid order ID");
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    try {
      const res = await axios.delete(`https://server-mk5u.onrender.com/api/orders/${id}`);
      alert(res.data.message);
      fetchOrders();
    } catch (error) {
      console.error("Error deleting order:", error);
      alert(error.response?.data?.message || "Failed to delete order");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`https://server-mk5u.onrender.com/api/orders/${id}/status`, { status });
      setOpenDropdown(null);
      fetchOrders(); // refresh list
    } catch (error) {
      console.error("Error updating status:", error);
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto bg-white shadow rounded-2xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        📦 Orders Dashboard
      </h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-600">No orders found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border-b">#</th>
                <th className="py-2 px-4 border-b">Name</th>
                <th className="py-2 px-4 border-b">Email</th>
                <th className="py-2 px-4 border-b">Phone</th>
                <th className="py-2 px-4 border-b">Address</th>
                <th className="py-2 px-4 border-b">City</th>
                <th className="py-2 px-4 border-b">Pincode</th>
                <th className="py-2 px-4 border-b">Payment</th>
                <th className="py-2 px-4 border-b">Date</th>
                <th className="py-2 px-4 border-b text-center">Action</th>
                <th className="py-2 px-4 border-b text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id} className="hover:bg-gray-50 transition border-b">
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">{order.name}</td>
                  <td className="py-2 px-4">{order.email}</td>
                  <td className="py-2 px-4">{order.phone}</td>
                  <td className="py-2 px-4">{order.address}</td>
                  <td className="py-2 px-4">{order.city}</td>
                  <td className="py-2 px-4">{order.pincode}</td>
                  <td className="py-2 px-4">{order.paymentMethod}</td>
                  <td className="py-2 px-4">{new Date(order.createdAt).toLocaleString()}</td>

                  {/* Delete button */}
                  <td className="py-2 px-4 text-center">
                    <button
                      onClick={() => handleDelete(order._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>

                  {/* Status dropdown */}
                  <td className="py-2 px-4 text-center relative">
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === order._id ? null : order._id)
                      }
                      className="bg-gray-200 text-gray-800 px-3 py-1 rounded hover:bg-gray-300 transition"
                    >
                      {order.status || "Pending"} ▼
                    </button>

                    {openDropdown === order._id && (
                      <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-200 rounded shadow-lg z-10">
                        <button
                          onClick={() => updateStatus(order._id, "Pending")}
                          className="block w-full text-left px-4 py-2 text-orange-600 hover:bg-orange-100"
                        >
                          Pending
                        </button>
                        <button
                          onClick={() => updateStatus(order._id, "Delivered")}
                          className="block w-full text-left px-4 py-2 text-green-600 hover:bg-green-100"
                        >
                          Delivered
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orderlist;

import React from "react";

function Dashboard() {
  // Dummy user profile
  const user = {
    username: "john_doe",
    email: "john@example.com",
    role: "USER",
  };

  // Dummy orders
  const orders = [
    { id: 1, product: "Solar Panel A", quantity: 2, status: "Delivered", date: "2025-09-20" },
    { id: 2, product: "Solar Panel B", quantity: 1, status: "Pending", date: "2025-09-23" },
    { id: 3, product: "Solar Panel C", quantity: 1, status: "Shipped", date: "2025-09-24" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded">
      {/* Profile Section */}
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Profile</h2>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>

      {/* Orders Section */}
      <div>
        <h2 className="text-xl font-semibold mb-2">My Orders</h2>
        <table className="w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Order ID</th>
              <th className="border p-2">Product</th>
              <th className="border p-2">Quantity</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td className="border p-2 text-center">{order.id}</td>
                <td className="border p-2">{order.product}</td>
                <td className="border p-2 text-center">{order.quantity}</td>
                <td className="border p-2 text-center">{order.status}</td>
                <td className="border p-2 text-center">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;

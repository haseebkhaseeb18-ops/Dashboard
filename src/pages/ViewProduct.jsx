

import React from "react";
import { useGrocery } from "../context/GroceryContext";
import { Link, useNavigate } from "react-router-dom";

export default function ViewProduct() {
  const { groceryItems, deleteGroceryItem, categories } = useGrocery();
  const navigate = useNavigate();

  // make sure groceryItems is always an array to avoid runtime errors
  const items = Array.isArray(groceryItems) ? groceryItems : [];
  console.log("groceryItems:", items);

  const handleDelete = (id) => {
    if (!id) return;
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteGroceryItem(id);
    }
  };

  // Safely render a category whether it's a string (id or name) or an object { _id, name }
  const renderCategory = (cat) => {
    if (!cat) return "—";
    if (typeof cat === "string") return cat;
    if (typeof cat === "object") return cat.name ?? cat._id ?? "—";
    return String(cat);
  };
  
  

  // Support image stored as a string (url) or an object like { url } / { src }
  const getImageSrc = (img) => {
    if (!img) return null;
    if (typeof img === "string") return img;
    if (typeof img === "object") return img.url ?? img.src ?? img.path ?? null;
    return null;
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Grocery Items</h2>
        <Link to="/create" className="bg-green-600 text-white px-3 py-2 rounded-md">
          + Add Product
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2 text-left">Name</th>
                <th className="border px-4 py-2 text-left">Category</th>
                <th className="border px-4 py-2 text-left">Quantity</th>
                <th className="border px-4 py-2 text-left">Price</th>
                <th className="border px-4 py-2 text-left">Brand</th>
                <th className="border px-4 py-2 text-left">Description</th>
                <th className="border px-4 py-2 text-left">Image</th>
                <th className="border px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const key = item._id ?? item.id ?? Math.random().toString(36).slice(2);
                const imgSrc = getImageSrc(item.image);
                return (
                  <tr key={key} className="odd:bg-white even:bg-gray-50">
                    <td className="border px-4 py-2">{item.name ?? "—"}</td>
                    <td className="border px-4 py-2">{renderCategory(item.category)}</td>
                    <td className="border px-4 py-2">{item.quantity ?? "—"}</td>
                    <td className="border px-4 py-2">₹{item.price ?? "—"}</td>
                    <td className="border px-4 py-2">{item.brand ?? "—"}</td>
                    <td className="border px-4 py-2">{item.description ?? "—"}</td>
                    <td className="border px-4 py-2">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={item.name ?? "product image"}
                          className="w-16 h-16 object-cover rounded"
                          onError={(e) => {
                            // hide broken images gracefully
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>
                    <td className="border px-4 py-2 text-center space-x-2">
                      <button
                        onClick={() => navigate(`/grocery/edit/${item._id ?? item.id}`)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id ?? item.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}








// context/GroceryContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const GroceryContext = createContext();
const API_BASE = "https://server-mk5u.onrender.com/api";

export const GroceryProvider = ({ children }) => {
  const [groceryItems, setGroceryItems] = useState([]);
  const [categories, setCategories] = useState([]);

  // Load categories & products
  useEffect(() => {
    const fetchData = async () => {
      try {
        const catRes = await axios.get(`${API_BASE}/categories`);
        setCategories(catRes.data);
      } catch (err) {
        console.error("Error loading categories:", err.response?.data || err.message);
      }

      try {
        const prodRes = await axios.get(`${API_BASE}/products`);
        setGroceryItems(prodRes.data);
      } catch (err) {
        console.error("Error loading products:", err.response?.data || err.message);
      }
    };

    fetchData();
  }, []);

  // =======================
  // CATEGORY FUNCTIONS
  // =======================
  const addCategory = async (category) => {
    try {
      // Prevent duplicate categories by name
      const existing = categories.find((c) => c.name === category.name);
      if (existing) return existing;

      const res = await axios.post(`${API_BASE}/categories`, category);
      setCategories((prev) => [...prev, res.data]);
      console.log("✅ Category added:", res.data);
      return res.data;
    } catch (err) {
      console.error("❌ Error adding category:", err.response?.data || err.message);
      alert("Failed to add category: " + (err.response?.data?.error || err.message));
      throw err;
    }
  };

  const deleteCategory = async (id) => {
    try {
      await axios.delete(`${API_BASE}/categories/${id}`);
      setCategories((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error("❌ Error deleting category:", err.response?.data || err.message);
    }
  };

  const updateCategory = async (id, updatedCategory) => {
    try {
      const res = await axios.put(`${API_BASE}/categories/${id}`, updatedCategory);
      setCategories((prev) =>
        prev.map((cat) => (cat._id === id ? res.data : cat))
      );
    } catch (err) {
      console.error("❌ Error updating category:", err.response?.data || err.message);
    }
  };

  // =======================
  // PRODUCT FUNCTIONS
  // =======================
  const addGroceryItem = async (item) => {
    try {
      let categoryId = item.category;

      // 1️⃣ If category is a string, find it in categories or create new
      if (typeof categoryId === "string") {
        const existing = categories.find((c) => c.name === categoryId);
        if (existing) {
          categoryId = existing._id;
        } else {
          const newCat = await addCategory({
            name: categoryId,
            description: "Auto-created",
          });
          categoryId = newCat._id;
        }
      }

      // 2️⃣ Send product to backend with proper category ID
      const payload = { ...item, category: categoryId };
      const res = await axios.post(`${API_BASE}/products`, payload);
      setGroceryItems((prev) => [...prev, res.data]);
      console.log("✅ Product added:", res.data);
    } catch (err) {
      console.error("❌ Error adding product:", err.response?.data || err.message);
      alert("❌ Failed to add product: " + (err.response?.data?.error || err.message));
    }
  };

  const updateGroceryItem = async (id, updatedItem) => {
    try {
      let categoryId = updatedItem.category;

      if (typeof categoryId === "object" && categoryId._id) categoryId = categoryId._id;

      const existing = categories.find(
        (c) => c._id === categoryId || c.name === categoryId
      );
      if (!existing) {
        const newCat = await addCategory({
          name: categoryId || "Unnamed",
          description: "Auto-created by update",
        });
        categoryId = newCat._id;
      } else categoryId = existing._id;

      const cleanItem = {
        ...updatedItem,
        category: categoryId,
        name: updatedItem.name?.trim() || "",
        price: Number(updatedItem.price) || 0,
        quantity: Number(updatedItem.quantity) || 0,
        description: updatedItem.description?.trim() || "",
        brand: updatedItem.brand?.trim() || "",
      };

      const res = await axios.put(`${API_BASE}/products/${id}`, cleanItem);
      setGroceryItems((prev) =>
        prev.map((item) => (item._id === id ? res.data : item))
      );
      console.log("✅ Product updated successfully:", res.data);
    } catch (err) {
      console.error("❌ Error updating product:", err.response?.data || err.message);
      alert("❌ Failed to update product: " + (err.response?.data?.error || err.message));
    }
  };

  const deleteGroceryItem = async (id) => {
    try {
      await axios.delete(`${API_BASE}/products/${id}`);
      setGroceryItems((prev) => prev.filter((item) => item._id !== id));
      console.log("✅ Deleted product:", id);
    } catch (err) {
      console.error("❌ Error deleting product:", err.response?.data || err.message);
      alert("❌ Failed to delete product.");
    }
  };

  return (
    <GroceryContext.Provider
      value={{
        groceryItems,
        addGroceryItem,
        updateGroceryItem,
        deleteGroceryItem,
        categories,
        addCategory,
        deleteCategory,
        updateCategory,
      }}
    >
      {children}
    </GroceryContext.Provider>
  );
};

export const useGrocery = () => useContext(GroceryContext);



























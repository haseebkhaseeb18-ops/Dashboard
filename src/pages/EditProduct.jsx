import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGrocery } from "../context/GroceryContext";

const EditProduct = () => {
  const { groceryItems, updateGroceryItem, categories } = useGrocery();
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: 0,
    price: 0,
    brand: "",
    description: "",
    image: ""
  });

  useEffect(() => {
    const product = groceryItems.find((item) => item._id === id);
    if (product) setFormData(product);
  }, [id, groceryItems]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateGroceryItem(id, formData);
    navigate("/view");//"/grocery"
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      <input
  type="text"
  name="category"
  placeholder="Enter category name"
  value={formData.category}
  onChange={handleChange}
  className="border p-2 w-full"
  required
/>

        <input
          type="text"
          name="quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="price"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="border p-2 w-full"
        />
        {formData.image && (
          <img
            src={formData.image}
            alt="Preview"
            className="w-24 h-24 object-cover mt-2 rounded"
          />
        )}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;

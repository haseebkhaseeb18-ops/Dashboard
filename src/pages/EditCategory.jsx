import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGrocery } from "../context/GroceryContext";

const EditCategory = () => {
  const { categories, updateCategory } = useGrocery();
  const { id } = useParams(); // ✅ this is MongoDB _id now
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: "",
  });

  // ✅ Load the category by _id
  useEffect(() => {
    const category = categories.find((cat) => cat._id === id);
    if (category) {
      setFormData(category);
    }
  }, [id, categories]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle image upload (preview only)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // local preview
      setFormData({
        ...formData,
        image: imageUrl,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateCategory(id, formData); // ✅ update using MongoDB _id
    navigate("/categories");//"/categories"
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Category</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-md p-2 h-24"
          ></textarea>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block font-medium mb-1">Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border p-2 rounded-md"
          />
          {formData.image && (
            <img
              src={formData.image}
              alt="Preview"
              className="w-24 h-24 object-cover mt-2 rounded"
            />
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default EditCategory;

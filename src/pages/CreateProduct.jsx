

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGrocery } from "../context/GroceryContext";

const CreateProduct = () => {
  const { addGroceryItem, categories } = useGrocery();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: 0,
    price: 0,
    brand: "",
    description: "",
    image: "",
    offer: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          image: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Ensure category is stored as an object with id and name
    const selectedCategory = categories.find(
      (cat) => cat._id === formData.category
    );
    const itemToAdd = {
      ...formData,
      category: selectedCategory || formData.category,
    };

    addGroceryItem(itemToAdd);
    navigate("/view");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 max-w-md mx-auto bg-white shadow-md p-6 rounded-lg"
    >
      {/* Product Name */}
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        onChange={handleChange}
        className="border p-2 w-full rounded"
        required
      />

      {/* Category */}
      <div>
        <label className="block mb-1 font-medium">Category</label>
        <input
          list="category-options"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Type or select category"
          className="border p-2 w-full rounded bg-gray-50 focus:ring-2 focus:ring-green-400"
          required
        />
        <datalist id="category-options">
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </datalist>
      </div>

      {/* Quantity */}
      <input
        type="number"
        name="quantity"
        value={formData.quantity}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, quantity: Number(e.target.value) }))
        }
        placeholder="Quantity"
        className="border p-2 w-full rounded"
        required
      />

      {/* Price */}
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, price: Number(e.target.value) }))
        }
        placeholder="Price"
        className="border p-2 w-full rounded"
        required
      />

      {/* Brand */}
      <input
        type="text"
        name="brand"
        placeholder="Brand"
        onChange={handleChange}
        className="border p-2 w-full rounded"
        required
      />

      {/* Description */}
      <input
        type="text"
        name="description"
        placeholder="Description"
        onChange={handleChange}
        className="border p-2 w-full rounded"
        required
      />

      {/* Image Upload */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="border p-2 w-full rounded"
        required
      />

      {/* Preview */}
      {formData.image && (
        <img
          src={formData.image}
          alt="Preview"
          className="w-24 h-24 object-cover mt-2 rounded"
        />
      )}

      {/* Offer Checkbox */}
      <div className="flex items-center">
        <input
          type="checkbox"
          name="offer"
          checked={formData.offer}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, offer: e.target.checked }))
          }
          className="mr-2"
        />
        <label className="text-gray-700">Mark as Offer Product</label>
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700 transition"
      >
        Add Item
      </button>
    </form>
  );
};

export default CreateProduct;

















// // src/pages/CreateForm.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useGrocery } from "../context/GroceryContext";

// const CreateProduct = () => {
//   const { addGroceryItem, categories } = useGrocery(); // ✅ get categories
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     category: "", // will hold MongoDB ObjectId
//     quantity: 0,
//     price: 0,
//     brand: "",
//     description: "",
//     image: "" // base64 string
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   // ✅ Handle file upload as Base64
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setFormData({
//           ...formData,
//           image: reader.result,
//         });
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     addGroceryItem(formData);
//     navigate("/view");//"/grocery"
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
//       <input
//         type="text"
//         name="name"
//         placeholder="Product Name"
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       />

//       {/* ✅ Category dropdown */}
//       <select
//         name="category"
//         value={formData.category}
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       >
//         <option value="">Select Category</option>
//         {categories.map((cat) => (
//           <option key={cat._id} value={cat._id}>
//             {cat.name}
//           </option>
//         ))}
//       </select>

//       {/* Quantity */}
//       <input
//         type="text"
//         name="quantity"
//         value={formData.quantity}
//         onChange={(e) =>
//           setFormData({ ...formData, quantity: Number(e.target.value) })
//         }
//         placeholder="Quantity"
//         className="border p-2 w-full"
//         required
//       />

//       {/* Price */}
//       <input
//         type="text"
//         name="price"
//         value={formData.price}
//         onChange={(e) =>
//           setFormData({ ...formData, price: Number(e.target.value) })
//         }
//         placeholder="Price"
//         className="border p-2 w-full"
//         required
//       />

//       <input
//         type="text"
//         name="brand"
//         placeholder="Brand"
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       />

//       <input
//         type="text"
//         name="description"
//         placeholder="Description"
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       />

//       {/* File Upload */}
//       <input
//         type="file"
//         accept="image/*"
//         onChange={handleImageChange}
//         className="border p-2 w-full"
//         required
//       />

//       {/* Preview */}
//       {formData.image && (
//         <img
//           src={formData.image}
//           alt="Preview"
//           className="w-24 h-24 object-cover mt-2 rounded"
//         />
//       )}

//       <button
//         type="submit"
//         className="bg-green-600 text-white px-4 py-2 rounded"
//       >
//         Add Item
//       </button>
//     </form>
//   );
// };

// export default CreateProduct;



// // src/pages/CreateProduct.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useGrocery } from "../context/GroceryContext";

// const CreateProduct = () => {
//   const { addGroceryItem, categories } = useGrocery(); // ✅ get categories
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     category: "", // will hold MongoDB ObjectId
//     quantity: 0,
//     price: 0,
//     brand: "",
//     description: "",
//     image: "" // base64 string
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   // ✅ Handle file upload as Base64
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = () => {
//       setFormData((prev) => ({
//         ...prev,
//         image: reader.result
//       }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.image) {
//       alert("Please select an image!");
//       return;
//     }

//     await addGroceryItem(formData);
//     navigate("/view"); // "/grocery"
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
//       <input
//         type="text"
//         name="name"
//         placeholder="Product Name"
//         value={formData.name}
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       />

//       {/* ✅ Category dropdown */}
//       <select
//         name="category"
//         value={formData.category}
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       >
//         <option value="">Select Category</option>
//         {categories.map((cat) => (
//           <option key={cat._id} value={cat._id}>
//             {cat.name}
//           </option>
//         ))}
//       </select>

//       {/* Quantity */}
//       <input
//         type="number"
//         name="quantity"
//         value={formData.quantity}
//         onChange={(e) =>
//           setFormData({ ...formData, quantity: Number(e.target.value) })
//         }
//         placeholder="Quantity"
//         className="border p-2 w-full"
//         required
//       />

//       {/* Price */}
//       <input
//         type="number"
//         name="price"
//         value={formData.price}
//         onChange={(e) =>
//           setFormData({ ...formData, price: Number(e.target.value) })
//         }
//         placeholder="Price"
//         className="border p-2 w-full"
//         required
//       />

//       <input
//         type="text"
//         name="brand"
//         placeholder="Brand"
//         value={formData.brand}
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       />

//       <input
//         type="text"
//         name="description"
//         placeholder="Description"
//         value={formData.description}
//         onChange={handleChange}
//         className="border p-2 w-full"
//         required
//       />

//       {/* File Upload */}
//       <input
//         type="file"
//         accept="image/*"
//         onChange={handleImageChange}
//         className="border p-2 w-full"
//         required
//       />

//       {/* Preview */}
//       {formData.image && (
//         <img
//           src={formData.image}
//           alt="Preview"
//           className="w-24 h-24 object-cover mt-2 rounded"
//         />
//       )}

//       <button
//         type="submit"
//         className="bg-green-600 text-white px-4 py-2 rounded"
//       >
//         Add Item
//       </button>
//     </form>
//   );
// };

// export default CreateProduct;

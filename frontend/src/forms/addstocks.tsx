import { useState } from "react";
// import { apiFetch } from "../api/apiService";

interface AddStocksProps {
  onBack?: () => void; // ✅ optional back handler
}

const AddStocks: React.FC<AddStocksProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
  name: "",
  group: "",
  maxStockLevel: "",
  rate: "",
  subGroup: "",
  description: "",
  availableQuantity: "",
  minStockLevel: "",
});


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch('/api/stocks/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }

    alert('Stock saved successfully!');
    if (onBack) onBack(); // go back after save
  } catch (err: any) {
    console.error("Stock submission failed:", err);
    alert(`Failed to save stock: ${err.message}`);
  }
};


  return (
    <div className="p-6 font-sans text-gray-700">
      {/* Header */}
      <h2 className="bg-gray-200 px-3 py-1 font-semibold text-center">
        Add Stock
      </h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Name */}
          <div>
            <label className="block text-sm mb-1">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          {/* Rate */}
          <div>
            <label className="block text-sm mb-1">Rate:</label>
            <input
              type="text"
              name="rate"
              value={formData.rate}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          {/* Available Quantity */}
          <div>
            <label className="block text-sm mb-1">Available Quantity:</label>
            <input
              type="text"
              name="availableQuantity"
              value={formData.availableQuantity}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          {/* Group */}
          <div>
            <label className="block text-sm mb-1">Group:</label>
            <input
              type="text"
              name="group"
              value={formData.group}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          {/* Sub Group */}
          <div>
            <label className="block text-sm mb-1">Sub Group:</label>
            <select
              name="subGroup"
              value={formData.subGroup}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="">Select Sub Group</option>
              <option value="subgroup1">Sub Group 1</option>
              <option value="subgroup2">Sub Group 2</option>
            </select>
          </div>

          {/* Min Stock Level */}
          <div>
            <label className="block text-sm mb-1">Min Stock Level:</label>
            <select
              name="minStockLevel"
              value={formData.minStockLevel}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="">Select Level</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Max Stock Level */}
          <div>
            <label className="block text-sm mb-1">Max Stock Level:</label>
            <input
              type="text"
              name="maxStockLevel"
              value={formData.maxStockLevel}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="block text-sm mb-1">Description:</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2 border rounded shadow hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-500 text-white px-8 py-2 rounded shadow hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStocks;

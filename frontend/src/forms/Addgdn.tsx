import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import { gdnAPI } from "../api/apiService";

type InventoryRow = {
  inventory: string;
  quantity: string;
  purpose: string;
  comments: string;
};

interface AddgdnProps {
  onBack?: () => void;
}

const Addgdn: React.FC<AddgdnProps> = ({ onBack }) => {
  const [gdnDate, setGdnDate] = useState("");
  const [description, setDescription] = useState("");
  const [rows, setRows] = useState<InventoryRow[]>([
    { inventory: "", quantity: "", purpose: "", comments: "" },
  ]);

  const handleAddRow = () => {
    setRows([...rows, { inventory: "", quantity: "", purpose: "", comments: "" }]);
  };

  const handleRemoveRow = (index: number) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: keyof InventoryRow, value: string) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      gdn_date: gdnDate,
      description,
      items: rows.map((r) => ({
        stock_item_id: parseInt(r.inventory, 10),
        quantity: parseInt(r.quantity, 10),
        purpose: r.purpose.toLowerCase(),
        comments: r.comments,
      })),
    };

    try {
      await gdnAPI.create(payload);
      alert("GDN submitted successfully!");

      setGdnDate("");
      setDescription("");
      setRows([{ inventory: "", quantity: "", purpose: "", comments: "" }]);
      if (onBack) onBack();
    } catch (err: any) {
      alert(`Error submitting GDN: ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-100 mb-4"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            Add GDN
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* First Add GDN Section */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gray-200 w-full h-8 flex items-center justify-center">
                <h2 className="text-lg font-semibold text-gray-800">Add GDN</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GDN Date:
                </label>
                <input
                  type="date"
                  value={gdnDate}
                  onChange={(e) => setGdnDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description:
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Second Add GDN Section */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gray-200 w-full h-8 flex items-center justify-center">
                <h2 className="text-lg font-semibold text-gray-800">Add GDN</h2>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Inventory Rows */}
              {rows.map((row, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Inventory:
                    </label>
                    <input
                      type="text"
                      placeholder="Enter inventory"
                      value={row.inventory}
                      onChange={(e) => handleChange(i, "inventory", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Purpose:
                    </label>
                    <select
                      value={row.purpose}
                      onChange={(e) => handleChange(i, "purpose", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Purpose</option>
                      <option value="issue">Issue</option>
                      <option value="transfer">Transfer</option>
                      <option value="return">Return</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="repair">Repair</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Enter quantity"
                        value={row.quantity}
                        onChange={(e) => handleChange(i, "quantity", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Comments:
                    </label>
                    <div className="flex items-center gap-2">
                      <select
                        value={row.comments}
                        onChange={(e) => handleChange(i, "comments", e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Comments</option>
                        <option value="good">Good</option>
                        <option value="damaged">Damaged</option>
                        <option value="expired">Expired</option>
                        <option value="needs_repair">Needs Repair</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add Inventory Button and Delete Icon */}
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2">
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(0)}
                      className="p-2 text-gray-600 hover:text-red-600"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
                >
                  Add Inventory
                </button>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-6">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium text-lg shadow-lg"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Addgdn;
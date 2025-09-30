import { useState, useEffect } from "react";
import { stockItemsAPI } from "../api/apiService";

interface AddMastersProps {
  onBack?: () => void;
  initialData?: any | null;
}

const AddMasters: React.FC<AddMastersProps> = ({ onBack, initialData }) => {
  const [formData, setFormData] = useState({
    inventoryType: "No",
    criticality: "No",
    minOrderLevel: "",
    selectUnit: "",
    expiryDate: "",
    selectedCategory: "",
    assetName: "",
    serialNumber: "",
    quantity: "",
    cost: "",
    igstRate: "",
    name: "",
    code: "",
    group: "",
    subgroup: "",
    minStockLevel: "",
    sacHsnCode: "",
    sgstRate: "",
    cgstRate: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        inventoryType: initialData.inventory_type ? "Yes" : "No",
        criticality: initialData.criticality ? "Yes" : "No",
        minOrderLevel: initialData.min_order_level || "",
        selectUnit: initialData.unit || "",
        expiryDate: initialData.expiry_date || "",
        selectedCategory: initialData.category || "",
        assetName: initialData.asset_name || "",
        serialNumber: initialData.serial_number || "",
        quantity: initialData.quantity || "",
        cost: initialData.cost || "",
        igstRate: initialData.igst_rate || "",
        name: initialData.name || "",
        code: initialData.code || "",
        group: initialData.group || "",
        subgroup: initialData.subgroup || "",
        minStockLevel: initialData.min_stock_level || "",
        sacHsnCode: initialData.sac_hsn_code || "",
        sgstRate: initialData.sgst_rate || "",
        cgstRate: initialData.cgst_rate || "",
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRadioChange = (fieldName: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      inventory_type: formData.inventoryType === "Yes",
      criticality: formData.criticality === "Yes",
      min_order_level: formData.minOrderLevel || null,
      unit: formData.selectUnit,
      expiry_date: formData.expiryDate || null,
      category: formData.selectedCategory,
      asset_name: formData.assetName,
      name: formData.name,
      code: formData.code,
      serial_number: formData.serialNumber,
      quantity: formData.quantity || 0,
      cost: formData.cost || null,
      group: formData.group,
      subgroup: formData.subgroup,
      min_stock_level: formData.minStockLevel || null,
      sac_hsn_code: formData.sacHsnCode,
      sgst_rate: formData.sgstRate || null,
      cgst_rate: formData.cgstRate || null,
      igst_rate: formData.igstRate || null,
    };

    const isEditing = !!initialData;

    try {
      if (isEditing) {
        await stockItemsAPI.update(initialData.id, payload);
      } else {
        await stockItemsAPI.create(payload);
      }

      alert(`Stock Item ${isEditing ? "updated" : "saved"} successfully!`);
      if (onBack) onBack();
    } catch (err: any) {
      console.error(`Failed to ${isEditing ? "update" : "save"} stock item`, err);
      alert(
        `Failed to ${isEditing ? "update" : "save"} stock item: ${err.message}`
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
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
            {initialData ? "Edit Stock Master" : "Add Stock Master"}
          </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information Section */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <h2 className="text-lg font-semibold text-gray-800 mb-6">
              Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Inventory Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Inventory Type:
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="inventoryType"
                      value="Yes"
                      checked={formData.inventoryType === "Yes"}
                      onChange={(e) => handleRadioChange("inventoryType", e.target.value)}
                      className="mr-2"
                    />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="inventoryType"
                      value="No"
                      checked={formData.inventoryType === "No"}
                      onChange={(e) => handleRadioChange("inventoryType", e.target.value)}
                      className="mr-2"
                    />
                    No
                  </label>
                </div>
              </div>

              {/* Criticality */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Criticality:
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="criticality"
                      value="Yes"
                      checked={formData.criticality === "Yes"}
                      onChange={(e) => handleRadioChange("criticality", e.target.value)}
                      className="mr-2"
                    />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="criticality"
                      value="No"
                      checked={formData.criticality === "No"}
                      onChange={(e) => handleRadioChange("criticality", e.target.value)}
                      className="mr-2"
                    />
                    No
                  </label>
                </div>
              </div>

              {/* Min. Order Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min. Order Level:
                </label>
                <input
                  type="text"
                  name="minOrderLevel"
                  value={formData.minOrderLevel}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Select Unit */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Unit:
                </label>
                <input
                  type="text"
                  name="selectUnit"
                  value={formData.selectUnit}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date:
                </label>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Selected Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Selected Category:
                </label>
                <input
                  type="text"
                  name="selectedCategory"
                  value={formData.selectedCategory}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Tax Section */}
          <div className="bg-gray-200 p-6 rounded-lg">
            <h2 className="text-lg font-semibold text-gray-800 mb-6">
              Tax Section
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Asset Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Asset Name:
                  </label>
                  <input
                    type="text"
                    name="assetName"
                    value={formData.assetName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Serial Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Serial Number:
                  </label>
                  <input
                    type="text"
                    name="serialNumber"
                    value={formData.serialNumber}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity:
                  </label>
                  <input
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Cost */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cost:
                  </label>
                  <input
                    type="text"
                    name="cost"
                    value={formData.cost}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* IGST Rate */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    IGST Rate:
                  </label>
                  <input
                    type="text"
                    name="igstRate"
                    value={formData.igstRate}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Middle Column */}
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name:
                  </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Group */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Group:
                  </label>
                  <select
                    name="group"
                    value={formData.group}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Group</option>
                    <option value="asset">Asset</option>
                    <option value="consumable">Consumable</option>
                    <option value="tool">Tool</option>
                    <option value="equipment">Equipment</option>
                  </select>
                </div>

                {/* Min. Stock Level */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min. Stock Level:
                  </label>
                  <input
                    type="text"
                    name="minStockLevel"
                    value={formData.minStockLevel}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* SGST Rate */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SGST Rate:
                  </label>
                  <select
                    name="sgstRate"
                    value={formData.sgstRate}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select SGST Rate</option>
                    <option value="9">9%</option>
                    <option value="18">18%</option>
                    <option value="28">28%</option>
                  </select>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Code:
                  </label>
                  <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Subgroup */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subgroup:
                  </label>
                  <input
                    type="text"
                    name="subgroup"
                    value={formData.subgroup}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* SAC/HSN Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SAC/HSN Code:
                  </label>
                  <input
                    type="text"
                    name="sacHsnCode"
                    value={formData.sacHsnCode}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* CGST Rate */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CGST Rate:
                  </label>
                  <input
                    type="text"
                    name="cgstRate"
                    value={formData.cgstRate}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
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

export default AddMasters;

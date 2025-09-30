import React, { useState } from "react";
import TextInput from "../components/TextInput";
import Select from "../components/Select";
import FileUpload from "../components/FileUpload";
import { grnAPI } from "../api/apiService";

const AddGRN: React.FC = () => {
  const [formData, setFormData] = useState<any>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (files: FileList | null) => {
    setFormData((prev: any) => ({ ...prev, attachments: files }));
  };

// import { apiFetch } from "../api/apiService";

// ... (imports and component setup remain the same)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const payload = {
    purchase_order: formData.purchaseOrder,
    supplier: formData.supplier,
    payment_mode: formData.paymentMode,
    invoice_number: formData.invoiceNumber,
    invoice_amount: formData.invoiceAmount,
    invoice_date: formData.invoiceDate,
    posting_date: formData.postingDate,
    related_to: formData.relatedTo,
    other_expense: formData.otherExpense,
    loading_expense: formData.loadingExpense,
    adjustment_amount: formData.adjustmentAmount,
    notes: formData.notes,
    items: [
      {
        inventory_type: formData.inventoryType,
        expected_quantity: formData.expectedQuantity,
        received_quantity: formData.receivedQuantity,
        approved_quantity: formData.approvedQuantity,
        rejected_quantity: formData.rejectedQuantity,
        rate: formData.rate,
        cgst_rate: formData.cgstRate,
        cgst_amount: formData.cgstAmount,
        sgst_rate: formData.sgstRate,
        sgst_amount: formData.sgstAmount,
        igst_rate: formData.igstRate,
        igst_amount: formData.igstAmount,
        amount: formData.amount,
        total_amount: formData.totalAmount,
        batch_no: formData.batchNo,
      },
    ],
  };

  try {
    await grnAPI.create(payload);

    alert("GRN submitted successfully!");
    // Optionally reset form or navigate away
  } catch (err) {
    console.error("Submit GRN failed:", err);
    alert(`Failed to submit GRN: ${err}`);
  }
};

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-lg font-semibold text-center border-b pb-2 mb-4">
          New GRN
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ---------- New GRN Section ---------- */}
          <div className="grid grid-cols-3 gap-4">
            <TextInput
              label="Purchase Order"
              name="purchaseOrder"
              value={formData.purchaseOrder || ""}
              onChange={handleInputChange}
            />

            <Select
              label="Supplier"
              name="supplier"
              value={formData.supplier || ""}
              onChange={handleSelectChange}
              options={[
                { value: "supplier1", label: "Supplier 1" },
                { value: "supplier2", label: "Supplier 2" },
              ]}
            />

            <Select
              label="Payment Mode"
              name="paymentMode"
              value={formData.paymentMode || ""}
              onChange={handleSelectChange}
              options={[
                { value: "cash", label: "Cash" },
                { value: "card", label: "Card" },
                { value: "upi", label: "UPI" },
              ]}
            />

            <TextInput
              label="Invoice Number"
              name="invoiceNumber"
              value={formData.invoiceNumber || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Related To"
              name="relatedTo"
              value={formData.relatedTo || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Invoice Amount"
              name="invoiceAmount"
              value={formData.invoiceAmount || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Invoice Date"
              type="date"
              name="invoiceDate"
              value={formData.invoiceDate || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Posting Date"
              type="date"
              name="postingDate"
              value={formData.postingDate || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Other Expense"
              name="otherExpense"
              value={formData.otherExpense || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Loading Expense"
              name="loadingExpense"
              value={formData.loadingExpense || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Adjustment Amount"
              name="adjustmentAmount"
              value={formData.adjustmentAmount || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Notes"
              name="notes"
              value={formData.notes || ""}
              onChange={handleInputChange}
            />
          </div>

          {/* ---------- Inventory Section ---------- */}
          <h2 className="text-lg font-semibold text-center border-b pb-2 mt-6">
            Inventory Details
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <TextInput
              label="Inventory Type"
              name="inventoryType"
              value={formData.inventoryType || ""}
              onChange={handleInputChange}
            />

            <Select
              label="Expected Quantity"
              name="expectedQuantity"
              value={formData.expectedQuantity || ""}
              onChange={handleSelectChange}
              options={[
                { value: "10", label: "10" },
                { value: "20", label: "20" },
              ]}
            />

            <Select
              label="Received Quantity"
              name="receivedQuantity"
              value={formData.receivedQuantity || ""}
              onChange={handleSelectChange}
              options={[
                { value: "5", label: "5" },
                { value: "10", label: "10" },
              ]}
            />

            <TextInput
              label="Approved Quantity"
              name="approvedQuantity"
              value={formData.approvedQuantity || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Rejected Quantity"
              name="rejectedQuantity"
              value={formData.rejectedQuantity || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Rate"
              name="rate"
              value={formData.rate || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="CGST Rate"
              name="cgstRate"
              value={formData.cgstRate || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="CGST Amount"
              name="cgstAmount"
              value={formData.cgstAmount || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="SGST Rate"
              name="sgstRate"
              value={formData.sgstRate || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="SGST Amount"
              name="sgstAmount"
              value={formData.sgstAmount || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="IGST Rate"
              name="igstRate"
              value={formData.igstRate || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="IGST Amount"
              name="igstAmount"
              value={formData.igstAmount || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Amount"
              name="amount"
              value={formData.amount || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Total Amount"
              name="totalAmount"
              value={formData.totalAmount || ""}
              onChange={handleInputChange}
            />

            <TextInput
              label="Batch No"
              name="batchNo"
              value={formData.batchNo || ""}
              onChange={handleInputChange}
            />
          </div>

          {/* ---------- Inventory Buttons ---------- */}
          <div className="flex gap-4 mt-4">
            <button
              type="button"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add Batch
            </button>
            <button
              type="button"
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Delete Inventory
            </button>
          </div>

          {/* ---------- Attachments ---------- */}
          <h2 className="text-lg font-semibold text-center border-b pb-2 mt-6">
            Attachments
          </h2>
          <FileUpload
            label="Upload File"
            onChange={handleFileChange}
            multiple
            fileSize="5MB"
          />

          {/* ---------- Save Button ---------- */}
          <div className="flex justify-center mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddGRN;

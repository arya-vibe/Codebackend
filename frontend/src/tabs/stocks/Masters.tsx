import React, { useState, useEffect } from "react";
import TopSearch from "../../components/TopSearch";
import Pagination from "../../components/Pagination";
import TableHead from "../../components/TopHead";
import AddMasters from "../../forms/Addmasters";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { stockItemsAPI } from "../../api/apiService";

const StockMasters: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  useEffect(() => {
    fetchStockItems();
  }, []);

  const fetchStockItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await stockItemsAPI.getAll();
      setData(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch stock items.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

const handleDelete = async (id: number) => {
  if (!window.confirm("Are you sure you want to delete this stock item?")) return;
  try {
    await stockItemsAPI.delete(id);
    fetchStockItems();
  } catch (err: any) {
    setError(err.message || "Failed to delete stock item.");
    console.error(err);
  }
};


  const handleAdd = () => {
    setEditingItem(null);
    setShowAddForm(true);
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setShowAddForm(true);
  };

  const handleBack = () => {
    setShowAddForm(false);
    setEditingItem(null);
    fetchStockItems(); // Refresh data when returning from form
  };

  return (
    <div className="p-4">
      {showAddForm ? (
        <AddMasters onBack={handleBack} initialData={editingItem} />
      ) : (
        <>
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-3">
            <TopSearch
              searchActive={true}
              onSearchToggle={() => console.log("toggle search")}
              onButtonClick={(btn) => {
                if (btn === "+ Add") handleAdd();
                else console.log("clicked", btn);
              }}
              buttons={["+ Add", "Export"]}
            />
            <Pagination
              totalPages={1}
              currentPage={1}
              totalItems={data.length}
              onPageChange={() => {}}
            />
          </div>

          {/* Table */}
          <div className="overflow-x-auto border rounded-md">
            <table className="min-w-full border-collapse">
              <TableHead
                columns={[
                  { label: "Action", align: "center" },
                  { label: "Name" },
                  { label: "Code" },
                  { label: "Serial Number" },
                  { label: "Category" },
                  { label: "Status", align: "center" },
                ]}
              />
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} className="text-center py-6">Loading...</td></tr>
                ) : error ? (
                  <tr><td colSpan={6} className="text-center py-6 text-red-500">{error}</td></tr>
                ) : data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-gray-500 py-6">
                      No records found
                    </td>
                  </tr>
                ) : (
                  data.map((row) => (
                    <tr key={row.id} className="text-center border-t">
                      <td className="py-2 flex justify-center gap-2">
                        <FiEdit onClick={() => handleEdit(row)} className="cursor-pointer text-blue-600" />
                        <FiTrash2 onClick={() => handleDelete(row.id)} className="cursor-pointer text-red-600" />
                      </td>
                      <td>{row.name}</td>
                      <td>{row.code}</td>
                      <td>{row.serial_number || '-'}</td>
                      <td>{row.category || '-'}</td>
                      <td>{row.status ? 'Active' : 'Inactive'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default StockMasters;

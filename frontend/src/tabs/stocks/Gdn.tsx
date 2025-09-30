import React, { useState, useEffect } from "react";
import TopBar from "../../components/TopBar";
import NoDataFound from "../../components/NoDataFound";
import Pagination from "../../components/Pagination";
import IconButton from "../../components/IconButton";
import { Edit, Trash2 } from "lucide-react";
import Addgdn from "../../forms/Addgdn";
import { gdnAPI } from "../../api/apiService";

type Column = { label: string; key: string };

const GDN: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 10;

  const tableHeaders: Column[] = [
    { label: "Action", key: "action" },
    { label: "ID", key: "id" },
    { label: "Date", key: "gdn_date" },
    { label: "Description", key: "description" },
    { label: "Created At", key: "created_at" },
  ];

  // ✅ Fetch all GDNs
  const fetchGDNs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await gdnAPI.getAll();
      setData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete GDN
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this GDN?")) return;
    try {
      await gdnAPI.delete(id);
      fetchGDNs(); // refresh
    } catch (err: any) {
      alert(`Error deleting GDN: ${err.message}`);
    }
  };

  useEffect(() => {
    fetchGDNs();
  }, []);

  const handleBack = () => {
    setShowAddForm(false);
    fetchGDNs(); // Refresh data when returning from form
  };

  const paginatedData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-4">
      <TopBar
        onSearch={(query) => console.log("Search:", query)}
        buttons={["Add", "Export"]}
        onButtonClick={(btn) => {
          if (btn === "Add") setShowAddForm(true);
        }}
      />

      {showAddForm ? (
        <Addgdn onBack={handleBack} />
      ) : (
        <div className="bg-white rounded-lg shadow mt-4 overflow-x-auto">
          <div className="flex justify-end items-center px-3 py-2">
            <Pagination
              currentPage={currentPage}
              totalItems={data.length}
              totalPages={Math.ceil(data.length / itemsPerPage)}
              onPageChange={setCurrentPage}
            />
          </div>

          <table className="w-full text-sm">
            <thead className="bg-gray-100 border-b">
              <tr>
                {tableHeaders.map((col) => (
                  <th key={col.key} className="px-3 py-2 text-left">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={tableHeaders.length} className="text-center py-6">
                    Loading...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={tableHeaders.length} className="text-center py-6 text-red-500">
                    {error}
                  </td>
                </tr>
              ) : paginatedData.length > 0 ? (
                paginatedData.map((row) => (
                  <tr key={row.id} className="border-b hover:bg-gray-50">
                    <td className="px-3 py-2 flex gap-2">
                      <IconButton tooltip="Edit" onClick={() => console.log("Edit", row)}>
                        <Edit className="w-4 h-4" />
                      </IconButton>
                      <IconButton tooltip="Delete" onClick={() => handleDelete(row.id)}>
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </IconButton>
                    </td>
                    <td className="px-3 py-2">{row.id}</td>
                    <td className="px-3 py-2">{row.gdn_date}</td>
                    <td className="px-3 py-2">{row.description || "-"}</td>
                    <td className="px-3 py-2">{row.created_at}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={tableHeaders.length} className="text-center py-6">
                    <NoDataFound message="No GDN Records Found" />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default GDN;

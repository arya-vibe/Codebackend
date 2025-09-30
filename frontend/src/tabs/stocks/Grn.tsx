import React, { useState, useEffect } from "react";
import Pagination from "../../components/Pagination";
import TableHead from "../../components/TopHead";
import NoDataFound from "../../components/NoDataFound";
import TopSearch from "../../components/TopSearch";
import AddGRN from "../../forms/Addgrn"; 
import { grnAPI } from "../../api/apiService";

const GRN = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchActive, setSearchActive] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false); 

  const fetchGRNs = async () => {
    setLoading(true);
    setError(null);
    try {
      const grnData = await grnAPI.getAll();
      setData(grnData);
    } catch (err: any) {
      setError(err.message || "Failed to fetch GRNs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGRNs();
  }, []);

  const columns = [
    { label: "Action", key: "action" },
    { label: "Name", key: "name" },
    { label: "Code", key: "code" },
    { label: "Serial Number", key: "serialNumber" },
    { label: "Type", key: "type" },
    { label: "Category", key: "category" },
    { label: "Expired Date", key: "expiredDate" },
    { label: "Status", key: "status" },
  ];

  const handleSearchToggle = () => {
    setSearchActive(!searchActive);
  };

  const handleButtonClick = (type: string) => {
    if (type === "Add") {
      setShowAddForm(true); // ✅ show Add GRN form inline
    } else if (type === "Export") {
      console.log("Export GRN data");
    }
  };

  return (
    <div className="p-4">
      {/* ✅ Top Search with Add & Export */}
      <TopSearch
        searchActive={searchActive}
        onSearchToggle={handleSearchToggle}
        onButtonClick={handleButtonClick}
        buttons={["Add", "Export"]}
      />

      {showAddForm ? (
        <div className="mt-4 border rounded-lg shadow-md bg-white p-4">
          <AddGRN /> {/* ✅ Render AddGRN form inline */}

          {/* Cancel button to go back to list */}
          <div className="flex justify-end mt-4">
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* ✅ Table */}
          <div className="overflow-x-auto border rounded-md shadow-sm mt-4">
            <table className="w-full border-collapse">
              <thead className="bg-gray-100 text-gray-600 text-sm font-semibold">
                <TableHead columns={columns} />
              </thead>
              <tbody className="text-center text-gray-700">
                {data.length > 0 ? (
                  data.map((item, idx) => (
                    <tr key={idx} className="border-t">
                      <td className="py-2">-</td>
                      <td>{item.name}</td>
                      <td>{item.code}</td>
                      <td>{item.serialNumber}</td>
                      <td>{item.type}</td>
                      <td>{item.category}</td>
                      <td>{item.expiredDate}</td>
                      <td>{item.status}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="py-6">
                      <NoDataFound />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ✅ Pagination */}
          <div className="flex justify-end mt-3">
            <Pagination
              totalItems={data.length}
              currentPage={1}
              totalPages={1}
              onPageChange={() => {}}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default GRN;

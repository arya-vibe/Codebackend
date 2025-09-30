import React, { useState } from "react";
import { FiSearch, FiPlus, FiDownload, FiEdit, FiTrash2 } from "react-icons/fi";
import AddStocks from "../../forms/addstocks"; // Import your AddStocks form

// Reusable Top Search Component
const TopSearch = ({ searchTerm, setSearchTerm }: any) => (
  <div className="flex items-center gap-2">
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search..."
      className="border border-gray-300 rounded px-2 py-1 focus:outline-none"
    />
    <FiSearch />
  </div>
);

// Table Head Component
const TableHead = ({ columns }: any) => (
  <thead className="bg-gray-100 text-gray-600 text-sm">
    <tr>
      {columns.map((col: string) => (
        <th key={col} className="py-2 px-4 text-center">{col}</th>
      ))}
    </tr>
  </thead>
);

// No Data Found Component
const NoDataFound = ({ colSpan }: any) => (
  <tr>
    <td colSpan={colSpan} className="text-center py-4 text-gray-400">
      No data found
    </td>
  </tr>
);

// Stock Table Component
const StockTable = ({ data }: any) => {
  const columns = ["Action", "Name", "Code", "Serial Number", "Type", "Category", "Expired Date", "Status"];
  return (
    <table className="min-w-full border border-gray-200">
      <TableHead columns={columns} />
      <tbody>
        {data.length === 0 ? (
          <NoDataFound colSpan={columns.length} />
        ) : (
          data.map((item: any, index: number) => (
            <tr key={index} className="border-t border-gray-200">
              <td className="text-center py-2">
                <FiEdit className="inline mx-1 cursor-pointer" />
                <FiTrash2 className="inline mx-1 cursor-pointer" />
              </td>
              <td className="text-center">{item.name}</td>
              <td className="text-center">{item.code}</td>
              <td className="text-center">{item.serialNumber}</td>
              <td className="text-center">{item.type}</td>
              <td className="text-center">{item.category}</td>
              <td className="text-center">{item.expiredDate}</td>
              <td className="text-center">{item.status}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

// Main Stock Component
const StockItems = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState<any[]>([]); // Replace with API data
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="p-6 font-sans">
      {showAddForm ? (
        <AddStocks onBack={() => setShowAddForm(false)} />  // Pass back handler
      ) : (
        <>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <TopSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-1 border px-3 py-1 rounded"
              >
                <FiPlus /> Add
              </button>
              <button className="flex items-center gap-1 border px-3 py-1 rounded">
                <FiDownload /> Export
              </button>
            </div>
          </div>

          {/* Table */}
          <StockTable data={data} />

          {/* Pagination (dummy) */}
          <div className="flex justify-end mt-4 text-gray-600">
            1-1 of 1 &lt; &gt;
          </div>
        </>
      )}
    </div>
  );
};

export default StockItems;

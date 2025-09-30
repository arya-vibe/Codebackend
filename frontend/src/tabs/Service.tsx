import React, { useState, useEffect } from "react";
import { FiEdit, FiEye, FiDownload, FiPlus } from "react-icons/fi";
import NoDataFound from "../components/NoDataFound";
import TableHead from "../components/TopHead";
import Pagination from "../components/Pagination";
import IconButton from "../components/IconButton";
import AddServiceForm from "../forms/addserviceform";
import TextInput from "../components/TextInput";
import SearchIcon from "../components/SearchIcon";
import { servicesAPI } from "../api/apiService";

interface ServiceItem {
  id: number;
  service_name: string;
  building: string;
  floor: string;
  unit: string;
  username: string;
  created_at: string;
}

const PAGE_SIZE = 10;

const Service: React.FC = () => {
  const [filterValues, setFilterValues] = useState({
    name: "",
    building: "",
    floor: "",
    unit: "",
    createdBy: "",
    createdOn: "",
  });
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [page, setPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(filterValues);

  const [servicesList, setServicesList] = useState<ServiceItem[]>([]);
  const [filteredData, setFilteredData] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const columns = [
    "Action",
    "Service Name",
    "Building",
    "Floor",
    "Unit",
    "Created by",
    "Create on",
  ];

  const fetchServices = async () => {
    setLoading(true);
    try {
      const data = await servicesAPI.getAll();
      setServicesList(data);
    } catch (err: any) {
      console.error("Failed to fetch services", err);
      setError(err.message || "Could not load services");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilterValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applyFilters = () => {
    setAppliedFilters(filterValues);
  };

  const handleEditService = async (id: number, updatedData: any) => {
    try {
      await servicesAPI.update(id, updatedData);
      fetchServices();
    } catch (err: any) {
      console.error("Failed to edit service", err);
      alert(err.message || "Failed to update service");
    }
  };

  const handleDeleteService = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      await servicesAPI.delete(id);
      fetchServices();
    } catch (err: any) {
      console.error("Failed to delete service", err);
      alert(err.message || "Failed to delete service");
    }
  };

  const handleViewService = async (id: number) => {
    try {
      const data = await servicesAPI.getById(id);
      console.log("Service details:", data);
      // Optionally open a modal here
    } catch (err: any) {
      console.error("Error fetching details", err);
      alert(err.message || "Failed to fetch service details");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    let servicesToFilter = servicesList;
    servicesToFilter = servicesToFilter.filter((service) => {
      return (
        service.service_name
          .toLowerCase()
          .includes(appliedFilters.name.toLowerCase()) &&
        service.building
          .toLowerCase()
          .includes(appliedFilters.building.toLowerCase()) &&
        service.floor
          .toLowerCase()
          .includes(appliedFilters.floor.toLowerCase()) &&
        service.unit
          .toLowerCase()
          .includes(appliedFilters.unit.toLowerCase()) &&
        (service.username || "")
          .toLowerCase()
          .includes(appliedFilters.createdBy.toLowerCase()) &&
        service.created_at
          .toLowerCase()
          .includes(appliedFilters.createdOn.toLowerCase())
      );
    });
    setFilteredData(servicesToFilter);
  }, [appliedFilters, servicesList]);

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const paginatedData = filteredData.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <div
      className="px-6 py-6"
      style={{ fontFamily: "'PT Sans', sans-serif", color: "gray" }}
    >
      {showAddForm ? (
        <div className="bg-white rounded-md shadow-md p-4 min-h-[500px]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Add Service</h2>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1 bg-gray-200 rounded"
            >
              Back
            </button>
          </div>
          <AddServiceForm
            onClose={() => setShowAddForm(false)}
            onSaveSuccess={fetchServices}
          />
        </div>
      ) : (
        <div>
          {/* Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-[-19px] ">
            <div className="flex flex-wrap gap-2 items-center">
              <SearchIcon onClick={() => setShowFilterRow((prev) => !prev)} />
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded hover:bg-gray-100"
              >
                <FiPlus /> Add
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded hover:bg-gray-100">
                <FiDownload /> QR Code
              </button>
              <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded hover:bg-gray-100">
                <FiDownload /> Export
              </button>
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              totalItems={filteredData.length}
              onPageChange={setPage}
              showControls={true}
            />
          </div>

          <div className="overflow-x-auto mt-5">
            <table className="min-w-full table-auto border-collapse">
              <TableHead
                columns={columns.map((label) => ({ label, center: true }))}
              />
              <tbody>
                {showFilterRow && (
                  <tr className="bg-gray-50 text-sm">
                    <td></td>
                    <td>
                      <TextInput
                        value={filterValues.name}
                        onChange={handleFilterInputChange}
                        name="name"
                        placeholder="Service Name"
                        label=""
                      />
                    </td>
                    <td>
                      <TextInput
                        value={filterValues.building}
                        onChange={handleFilterInputChange}
                        name="building"
                        placeholder="Building"
                        label=""
                      />
                    </td>
                    <td>
                      <TextInput
                        value={filterValues.floor}
                        onChange={handleFilterInputChange}
                        name="floor"
                        placeholder="Floor"
                        label=""
                      />
                    </td>
                    <td>
                      <TextInput
                        value={filterValues.unit}
                        onChange={handleFilterInputChange}
                        name="unit"
                        placeholder="Unit"
                        label=""
                      />
                    </td>
                    <td>
                      <TextInput
                        value={filterValues.createdBy}
                        onChange={handleFilterInputChange}
                        name="createdBy"
                        placeholder="Created By"
                        label=""
                      />
                    </td>
                    <td className="flex items-center gap-2">
                      <TextInput
                        value={filterValues.createdOn}
                        onChange={handleFilterInputChange}
                        name="createdOn"
                        placeholder="Created On"
                        label=""
                      />
                      <button
                        onClick={applyFilters}
                        className="px-3 py-1 bg-gray-400 text-white rounded mb-3 h-9 w-15 "
                      >
                        Go
                      </button>
                    </td>
                  </tr>
                )}
                {loading ? (
                  <tr>
                    <td colSpan={columns.length} className="text-center py-6">
                      Loading...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="text-center py-6 text-red-500"
                    >
                      {error}
                    </td>
                  </tr>
                ) : paginatedData.length > 0 ? (
                  paginatedData.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="p-2 text-left">
                        <span className="inline-flex items-center gap-2">
                          <IconButton
                            tooltip="View"
                            onClick={() => handleViewService(item.id)}
                          >
                            <FiEye />
                          </IconButton>
                          <IconButton
                            tooltip="Edit"
                            onClick={() =>
                              handleEditService(item.id, item)
                            }
                          >
                            <FiEdit />
                          </IconButton>
                        </span>
                      </td>
                      <td className="p-2 text-left">{item.service_name}</td>
                      <td className="p-2 text-left">{item.building}</td>
                      <td className="p-2 text-left">{item.floor}</td>
                      <td className="p-2 text-left">{item.unit}</td>
                      <td className="p-2 text-left">{item.username}</td>
                      <td className="p-2 text-left">
                        {new Date(item.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="text-center py-6">
                      <NoDataFound />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Service;

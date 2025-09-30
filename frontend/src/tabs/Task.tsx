import React, { useState, useEffect } from "react";
import TextInput from "../components/TextInput";
import { FiEye, FiTrash2 } from "react-icons/fi";
import Pagination from "../components/Pagination";
import TableHead from "../components/TopHead";
import NoDataFound from "../components/NoDataFound";
import TopSearch from "../components/TopSearch";
import ViewTask from "../forms/viewtask";
import { tasksAPI } from "../api/apiService";
import IconButton from "../components/IconButton";

const Task = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [filterValues, setFilterValues] = useState({
    serviceName: "",
    checklistName: "",
    status: "",
    assignedTo: "",
    startDate: "",
  });

  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [filteredTasks, setFilteredTasks] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTask, setSelectedTask] = useState<any | null>(null);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(tasks.length / itemsPerPage);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tasksAPI.getAll();
      setTasks(data);
      setFilteredTasks(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch tasks.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.delete(id);
        fetchTasks(); // Refresh the list
      } catch (err: any) {
        alert(err.message || "Failed to delete task.");
        console.error(err);
      }
    }
  };


  const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(event.target.value);
  };

  const handleFilterInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilterValues((prev) => ({ ...prev, [name]: value }));
  };

  const filterTasks = () => {
    let tasksToFilter = tasks;

    if (filter !== "All") {
      tasksToFilter = tasksToFilter.filter((task) => task.status === filter);
    }

    tasksToFilter = tasksToFilter.filter((task) => {
      return (
        task.service_name
          .toLowerCase()
          .includes(filterValues.serviceName.toLowerCase()) &&
        task.checklist_name
          .toLowerCase()
          .includes(filterValues.checklistName.toLowerCase()) &&
        task.status.toLowerCase().includes(filterValues.status.toLowerCase()) &&
        task.assigned_to_name
          .toLowerCase()
          .includes(filterValues.assignedTo.toLowerCase()) &&
        task.start_date.toLowerCase().includes(filterValues.startDate.toLowerCase())
      );
    });

    if (searchTerm.trim() !== "") {
      tasksToFilter = tasksToFilter.filter((task) =>
        Object.values(task).join(" ").toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredTasks(tasksToFilter);
  };

  useEffect(() => {
    filterTasks();
  }, [filter, filterValues, searchTerm, tasks]);

  const columns = [
    "Action",
    "Service Name",
    "Checklist Name",
    "Status",
    "Assigned to",
    "Start Date",
  ];

  if (selectedTask) {
    return (
      <div className="w-full px-6 py-4">
        <button
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded-md"
          onClick={() => setSelectedTask(null)}
        >
          ← Back to Tasks
        </button>
        <ViewTask task={selectedTask} />
      </div>
    );
  }

  return (
    <div
      className="w-full px-6 py-4"
      style={{ fontFamily: "'PT Sans', sans-serif", color: "gray" }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center h-[40px] mb-[-10px]">
            <TopSearch
              searchActive={showFilterRow}
              onSearchToggle={() => setShowFilterRow((prev) => !prev)}
              onButtonClick={() => {}}
              buttons={[]}
            />
          </div>
          <div className="flex items-center space-x-4 border border-gray-300 rounded-md p-2">
            {["All", "Pending", "Completed", "Overdue"].map((status) => (
              <label key={status} className="inline-flex items-center">
                <input
                  type="radio"
                  name="task-filter"
                  value={status}
                  checked={filter === status}
                  onChange={handleFilterChange}
                  className="form-radio h-4 w-4 text-blue-600"
                />
                <span className="ml-2 text-sm text-gray-700">{status}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Right side: Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={tasks.length}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <TableHead columns={columns.map((label) => ({ label }))} />
          <tbody>
            {showFilterRow && (
              <tr className="bg-gray-50 text-sm">
                <td></td>
                <td>
                  <TextInput
                    label=""
                    value={filterValues.serviceName}
                    onChange={handleFilterInputChange}
                    name="serviceName"
                    placeholder="Service Name"
                  />
                </td>
                <td>
                  <TextInput
                    label=""
                    value={filterValues.checklistName}
                    onChange={handleFilterInputChange}
                    name="checklistName"
                    placeholder="Checklist Name"
                  />
                </td>
                <td>
                  <TextInput
                    label=""
                    value={filterValues.status}
                    onChange={handleFilterInputChange}
                    name="status"
                    placeholder="Status"
                  />
                </td>
                <td>
                  <TextInput
                    label=""
                    value={filterValues.assignedTo}
                    onChange={handleFilterInputChange}
                    name="assignedTo"
                    placeholder="Assigned To"
                  />
                </td>
                <td>
                  <TextInput
                    label=""
                    value={filterValues.startDate}
                    onChange={handleFilterInputChange}
                    name="startDate"
                    placeholder="Start Date"
                  />
                </td>
              </tr>
            )}
            {loading ? (
              <tr><td colSpan={columns.length} className="text-center py-6">Loading...</td></tr>
            ) : error ? (
              <tr><td colSpan={columns.length} className="text-center py-6 text-red-500">{error}</td></tr>
            ) : filteredTasks.length > 0 ? (
              filteredTasks
                .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                .map((task) => (
                  <tr
                    key={task.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="p-2 text-left flex gap-2">
                      <IconButton tooltip="View" onClick={() => setSelectedTask(task)}>
                        <FiEye />
                      </IconButton>
                      <IconButton tooltip="Delete" onClick={() => handleDelete(task.id)}>
                        <FiTrash2 />
                      </IconButton>
                    </td>
                    <td className="p-2 text-left">{task.service_name}</td>
                    <td className="p-2 text-left">{task.checklist_name}</td>
                    <td className="p-2 text-left">{task.status}</td>
                    <td className="p-2 text-left">{task.assigned_to_name}</td>
                    <td className="p-2 text-left">{new Date(task.start_date).toLocaleString()}</td>
                  </tr>
                ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-6 text-gray-500"
                >
                  <NoDataFound />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Task;

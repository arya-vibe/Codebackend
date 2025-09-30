import React, { useState, useEffect } from 'react';
import { FiEdit, FiEye, FiPlus, FiDownload, FiTrash2 } from 'react-icons/fi';
import { TbQrcode } from 'react-icons/tb';
import NoDataFound from '../components/NoDataFound';
import TableHead from '../components/TopHead';
import IconButton from '../components/IconButton';
import { useNavigate } from 'react-router-dom';
import AssociationForm from '../forms/associationform';
import TextInput from '../components/TextInput';
import TopSearch from '../components/TopSearch';
import EditFormChecklist from '../forms/editformchecklist';
import ViewFormChecklist from '../forms/viewformchecklist';
import ChecklistForm from '../forms/addchecklist';
import { checklistsAPI } from '../api/apiService';


const PAGE_SIZE = 10;

const Checklist = () => {
  const navigate = useNavigate();
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [filterValues, setFilterValues] = useState({
    name: '',
    startDate: '',
    endDate: '',
    group: '',
    frequency: '',
    priorityLevel: '',
  });
  const [page, setPage] = useState(1);

  const [showAddForm, setShowAddForm] = useState(false);
  const [showAssociateView, setShowAssociateView] = useState(false);

  const [checklistData, setChecklistData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewChecklistId, setViewChecklistId] = useState<number | null>(null);
  const [editChecklistId, setEditChecklistId] = useState<number | null>(null);

  const columns = [
    'Action',
    'Name',
    'Start Date',
    'End Date',
    'No. Of Group',
    'Frequency',
    'Priority Level',
    'Associations',
  ];

  const fetchChecklists = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await checklistsAPI.getAll();
      setChecklistData(data);
      setFilteredData(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch checklists.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this checklist?')) {
      try {
        await checklistsAPI.delete(id);
        fetchChecklists(); // Refresh the list
      } catch (err: any) {
        alert(err.message || "Failed to delete checklist.");
        console.error(err);
      }
    }
  };


  const handleFilterInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilterValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const filterChecklists = () => {
    let checklistsToFilter = checklistData;

    checklistsToFilter = checklistsToFilter.filter(checklist => {
      return (
        checklist.name.toLowerCase().includes(filterValues.name.toLowerCase()) &&
        checklist.start_date.toLowerCase().includes(filterValues.startDate.toLowerCase()) &&
        checklist.end_date.toLowerCase().includes(filterValues.endDate.toLowerCase()) &&
        String(checklist.groups.length).toLowerCase().includes(filterValues.group.toLowerCase()) &&
        checklist.frequency.toLowerCase().includes(filterValues.frequency.toLowerCase()) &&
        checklist.priority_level.toLowerCase().includes(filterValues.priorityLevel.toLowerCase())
      );
    });

    if (searchTerm.trim() !== '') {
      checklistsToFilter = checklistsToFilter.filter(checklist =>
        Object.values(checklist)
          .join(' ')
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    setFilteredData(checklistsToFilter);
  };

  useEffect(() => {
    filterChecklists();
  }, [filterValues, searchTerm, checklistData]);

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const paginatedData = filteredData.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const handleSaveChecklist = (newChecklist: any) => {
    fetchChecklists(); // Refetch all checklists after saving a new one
    setShowAddForm(false); // go back to table view
  };

  return (
    <div className="w-full px-6 py-4" style={{ fontFamily: "'PT Sans', sans-serif", color: 'gray' }}>
      {showAssociateView ? (
        <AssociationForm />
      ) : showAddForm ? (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Add Checklist</h2>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg"
            >
              Back
            </button>
          </div>
          <ChecklistForm onSaveSuccess={handleSaveChecklist} />
        </div>
      ) : (
        <div>
          <TopSearch
            searchActive={showFilterRow}
            onSearchToggle={() => setShowFilterRow((prev) => !prev)}
            onButtonClick={(type) => {
              if (type === "0") setShowAddForm(true);
            }}
            buttons={[
              <span key="add"><FiPlus className="inline mr-1" /> Add</span>,
              <span key="qrcode"><TbQrcode className="inline mr-1" /> QR Code</span>,
              <span key="export"><FiDownload className="inline mr-1" /> Export</span>
            ]}
          />

          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse">
              <TableHead columns={columns.map((label) => ({ label }))} />
              <tbody>
                {showFilterRow && (
                  <tr className="bg-gray-50 text-sm">
                    <td></td>
                    <td>
                      <TextInput label="" value={filterValues.name} onChange={handleFilterInputChange} name="name" placeholder="Name" />
                    </td>
                    <td>
                      <TextInput label="" value={filterValues.startDate} onChange={handleFilterInputChange} name="startDate" placeholder="Start Date" />
                    </td>
                    <td>
                      <TextInput label="" value={filterValues.endDate} onChange={handleFilterInputChange} name="endDate" placeholder="End Date" />
                    </td>
                    <td>
                      <TextInput label="" value={filterValues.group} onChange={handleFilterInputChange} name="group" placeholder="Group" />
                    </td>
                    <td>
                      <TextInput label="" value={filterValues.frequency} onChange={handleFilterInputChange} name="frequency" placeholder="Frequency" />
                    </td>
                    <td>
                      <TextInput label="" value={filterValues.priorityLevel} onChange={handleFilterInputChange} name="priorityLevel" placeholder="Priority Level" />
                    </td>
                    <td></td>
                  </tr>
                )}
                {loading ? (
                  <tr><td colSpan={columns.length} className="text-center py-6">Loading...</td></tr>
                ) : error ? (
                  <tr><td colSpan={columns.length} className="text-center py-6 text-red-500">{error}</td></tr>
                ) : paginatedData.length > 0 ? (
                  paginatedData.map((item, idx) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="p-2 border-x-0 text-left">
                        <span className="inline-flex items-center gap-2">
                          <IconButton tooltip="View" onClick={() => setViewChecklistId(item.id)}>
                            <FiEye />
                          </IconButton>
                          <IconButton tooltip="Edit" onClick={() => setEditChecklistId(item.id)}>
                            <FiEdit />
                          </IconButton>
                          <IconButton tooltip="Delete" onClick={() => handleDelete(item.id)}>
                            <FiTrash2 />
                          </IconButton>
                        </span>
                      </td>
                      <td className="p-2 border-x-0 text-left">{item.name}</td>
                      <td className="p-2 border-x-0 text-left">{item.start_date}</td>
                      <td className="p-2 border-x-0 text-left">{item.end_date}</td>
                      <td className="p-2 border-x-0 text-left">{item.groups.length}</td>
                      <td className="p-2 border-x-0 text-left">{item.frequency}</td>
                      <td className="p-2 border-x-0 text-left">{item.priority_level}</td>
                      <td className="p-2 border-x-0 text-left">
                        <button
                          className="bg-blue-200 text-blue-800 px-2 py-0.5 text-xs rounded"
                          onClick={() => setShowAssociateView(true)}
                        >
                          Associations
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="text-center py-6 text-gray-500">
                      <NoDataFound />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {viewChecklistId !== null && (
            <div className="my-4 p-4 bg-gray-100 rounded">
              <button onClick={() => setViewChecklistId(null)} className="text-blue-600 underline float-right">Close</button>
              <ViewFormChecklist />
            </div>
          )}

          {editChecklistId !== null && (
            <div className="my-4 p-4 bg-gray-100 rounded">
              <button onClick={() => setEditChecklistId(null)} className="text-blue-600 underline float-right">Close</button>
              <EditFormChecklist />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Checklist;

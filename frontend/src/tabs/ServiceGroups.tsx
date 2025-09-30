import { useState,useEffect } from "react";
import { Plus, Download, QrCode, Edit, Trash2 } from "lucide-react";
// import Pagination from "../components/Pagination";
import NoDataFound from "../components/NoDataFound";
import AddServiceGroups from "../forms/Addservicegroups";
import TopSearch from "../components/TopSearch";
import { serviceGroupsAPI } from "../api/apiService";

interface IServiceGroup {
  id: number;
  name: string;
  subgroups_data: { name: string }[];
}

interface ServiceGroupsProps {
  serviceGroups: IServiceGroup[];
  loadingGroups: boolean;
  errorGroups: string | null;
  refreshServiceGroups: () => void;
}

const ServiceGroups: React.FC = () => {
  const [serviceGroups, setServiceGroups] = useState<IServiceGroup[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [errorGroups, setErrorGroups] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchActive, setSearchActive] = useState(false);

 
  // ✅ Fetch groups on mount
  const fetchServiceGroups = async () => {
    setLoadingGroups(true);
    try {
      const data = await serviceGroupsAPI.getAll();
      setServiceGroups(data);
      setErrorGroups(null);
    } catch (err: any) {
      setErrorGroups(err.message);
    } finally {
      setLoadingGroups(false);
    }
  };

  useEffect(() => {
    fetchServiceGroups();
  }, []);

  const handleSaveGroup = async (data: { name: string; subgroups: string[] }) => {
  try {
    // POST request to backend
    await serviceGroupsAPI.create(data);

    alert("Service group saved successfully!");

    // Close modal
    setShowAddForm(false);

    // Refetch all service groups to show the new one
    fetchServiceGroups();
  } catch (err: any) {
    alert(`Save failed: ${err.message}`);
    console.error(err);
  }
};




    return (
    <div className="p-6">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <TopSearch
            searchActive={searchActive}
            onSearchToggle={() => setSearchActive(!searchActive)}
            onButtonClick={() => {}}
            buttons={[]}
          />
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-1 px-3 py-2 border rounded-md"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-md">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Action</th>
              <th className="px-4 py-2 text-left">Service Group</th>
              <th className="px-4 py-2 text-left">Sub Service Group</th>
            </tr>
          </thead>
          <tbody>
            {loadingGroups ? (
              <tr><td colSpan={3} className="text-center py-6">Loading...</td></tr>
            ) : errorGroups ? (
              <tr><td colSpan={3} className="text-center py-6 text-red-500">{errorGroups}</td></tr>
            ) : serviceGroups.length === 0 ? (
              <tr>
                <td colSpan={3} className="py-6">
                  <NoDataFound />
                </td>
              </tr>
            ) : (
              serviceGroups.map((group) => (
                <tr key={group.id} className="border-t">
                  <td className="px-4 py-2 flex gap-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                  <td className="px-4 py-2">{group.name}</td>
                  <td className="px-4 py-2">
                    {group.subgroups_data.length > 0
                      ? group.subgroups_data.map(sg => sg.name).join(", ")
                      : "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-[600px] relative">
            <button
              onClick={() => setShowAddForm(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
            >
              ✖
            </button>
            <AddServiceGroups onSave={handleSaveGroup} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceGroups;
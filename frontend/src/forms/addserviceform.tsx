import React, { useState, useEffect } from 'react';
import TextInput from '../components/TextInput';
import FileUpload from '../components/FileUpload';
import Select from '../components/Select';
import { servicesAPI, serviceGroupsAPI } from '../api/apiService';

interface ServiceGroup {
  id: number;
  name: string;
  subgroups_data: { id: number; name: string }[];
}

interface AddServiceFormProps {
  onClose?: () => void;
  onSaveSuccess?: () => void;
}

const AddServiceForm: React.FC<AddServiceFormProps> = ({ onClose, onSaveSuccess }) => {
  const [serviceGroups, setServiceGroups] = useState<ServiceGroup[]>([]);
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [errorGroups, setErrorGroups] = useState<string | null>(null);

  const [serviceName, setServiceName] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [unit, setUnit] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedGroupId, setSelectedGroupId] = useState<string>('');
  const [subGroups, setSubGroups] = useState<{ id: number; name: string }[]>([]);
  const [selectedSubGroupId, setSelectedSubGroupId] = useState<string>('');

  // Fetch service groups on mount
  useEffect(() => {
    const fetchServiceGroups = async () => {
      setLoadingGroups(true);
      try {
        const data: ServiceGroup[] = await serviceGroupsAPI.getAll();
        setServiceGroups(data);
        setErrorGroups(null);
      } catch (err: any) {
        setErrorGroups(err.message);
      } finally {
        setLoadingGroups(false);
      }
    };
    fetchServiceGroups();
  }, []);

  const handleGroupChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const groupId = e.target.value;
    setSelectedGroupId(groupId);
    setSelectedSubGroupId(''); // reset sub-group
    const selectedGroup = serviceGroups.find(g => g.id.toString() === groupId);
    setSubGroups(selectedGroup ? selectedGroup.subgroups_data : []);
  };

  const handleFileChange = (files: FileList | null) => {
    setAttachments(files ? Array.from(files) : []);
  };

  const handleSave = async () => {
    if (!serviceName || !selectedGroupId || !selectedSubGroupId) {
      alert('Please fill required fields.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('service_name', serviceName);
      formData.append('building', building);
      formData.append('floor', floor);
      formData.append('unit', unit);
      formData.append('service_group_id', selectedGroupId);
      formData.append('service_sub_group_id', selectedSubGroupId);
      formData.append('latitude', latitude);
      formData.append('longitude', longitude);

      if (attachments.length > 0) {
        formData.append('attachment', attachments[0]);
      }

      await servicesAPI.create(formData);

      alert('Service saved successfully!');
      onSaveSuccess?.();
      onClose?.();
    } catch (err: any) {
      console.error('Error saving service:', err);
      alert(`Failed to save service: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
        <TextInput
          label="Service Name:"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
          name="serviceName"
          required
        />
        <TextInput
          label="Building:"
          value={building}
          onChange={(e) => setBuilding(e.target.value)}
          name="building"
        />
        <TextInput
          label="Floor:"
          value={floor}
          onChange={(e) => setFloor(e.target.value)}
          name="floor"
        />
        <TextInput
          label="Unit:"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          name="unit"
        />

        <Select
          label="Service Group"
          options={
            loadingGroups
              ? []
              : serviceGroups.map((g) => ({ value: g.id.toString(), label: g.name }))
          }
          value={selectedGroupId}
          onChange={handleGroupChange}
          required
        />

        <Select
  label="Sub Service Group"
  options={subGroups.map((sg) => ({ value: sg.id.toString(), label: sg.name }))}
  value={selectedSubGroupId}
  onChange={(e) => setSelectedSubGroupId(e.target.value)}
  required
/>


        <TextInput
          label="Latitude:"
          value={latitude}
          onChange={(e) => setLatitude(e.target.value)}
          name="latitude"
        />
        <TextInput
          label="Longitude:"
          value={longitude}
          onChange={(e) => setLongitude(e.target.value)}
          name="longitude"
        />
      </div>

      <div className="mt-6 mb-4 text-left">
        <h4 className="bg-gray-300 font-semibold mb-2 text-center">Attachments</h4>
        <div className="flex justify-left">
          <FileUpload onChange={handleFileChange} />
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          className="bg-[#7991BB] text-white px-6 py-2 rounded-md hover:bg-[#5e6e99] transition"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save'}
        </button>
      </div>

      {errorGroups && (
        <div className="text-red-500 mt-4 text-center">
          Failed to load service groups: {errorGroups}
        </div>
      )}
    </div>
  );
};

export default AddServiceForm;

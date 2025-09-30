import { useState } from "react";

interface AddServiceGroupsProps {
  onSave: (group: { name: string; subgroups: string[] }) => void | Promise<void>;
}

const AddServiceGroups: React.FC<AddServiceGroupsProps> = ({ onSave }) => {
  const [groupName, setGroupName] = useState("");
  const [subGroups, setSubGroups] = useState<string[]>([]);

  const addSubGroup = () => setSubGroups([...subGroups, ""]);

  const updateSubGroup = (index: number, value: string) => {
    const updated = [...subGroups];
    updated[index] = value;
    setSubGroups(updated);
  };

  const removeSubGroup = (index: number) => {
    setSubGroups(subGroups.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (!groupName.trim()) return;
    onSave({ name: groupName, subgroups: subGroups });
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Add Service Group</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Service Group Name</label>
        <input
          type="text"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          className="border p-2 w-full rounded"
        />
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium">Sub Groups</label>
          <button
            type="button"
            onClick={addSubGroup}
            className="px-2 py-1 bg-[#7991BB] text-white rounded"
          >
            + Add Sub Group
          </button>
        </div>

        {subGroups.map((sub, idx) => (
          <div key={idx} className="flex gap-2 mb-2">
            <input
              type="text"
              value={sub}
              onChange={(e) => updateSubGroup(idx, e.target.value)}
              className="border p-2 flex-1 rounded"
            />
            <button
              type="button"
              onClick={() => removeSubGroup(idx)}
              className="px-2 py-1 bg-red-500 text-white rounded"
            >
              ✖
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-[#7991BB] text-white rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddServiceGroups;

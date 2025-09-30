import React, { useState } from "react";
import Navbar from "../components/Navbar";
import FileUpload from "../components/FileUpload";

const ViewService: React.FC = () => {
  const [serviceName, setServiceName] = useState("Cleaning");
  const [building, setBuilding] = useState("Digi");
  const [floor, setFloor] = useState("1");
  const [unit, setUnit] = useState("Copilot");
  const [group, setGroup] = useState("Soft Service");
  const [subGroup, setSubGroup] = useState("Sub Soft Service");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Tabs */}
      <div className="w-full max-w-6xl mx-auto px-6 py-4">
        <div className="flex space-x-6 border-b mb-6">
          <button className="pb-2 border-b-2 border-blue-600 font-semibold">
            Service
          </button>
          <button className="pb-2 text-gray-600 hover:text-black">Checklist</button>
          <button className="pb-2 text-gray-600 hover:text-black">Task</button>
        </div>

        {/* Service Form */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Service Name */}
          <div>
            <label className="block text-sm mb-1">Service Name:</label>
            <input
              type="text"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Building */}
          <div>
            <label className="block text-sm mb-1">Building:</label>
            <input
              type="text"
              value={building}
              onChange={(e) => setBuilding(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Floor */}
          <div>
            <label className="block text-sm mb-1">Floor:</label>
            <input
              type="text"
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Unit */}
          <div>
            <label className="block text-sm mb-1">Unit:</label>
            <input
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Service Group */}
          <div>
            <label className="block text-sm mb-1">Service Group:</label>
            <input
              type="text"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Service Sub Group */}
          <div>
            <label className="block text-sm mb-1">Service Sub Group:</label>
            <input
              type="text"
              value={subGroup}
              onChange={(e) => setSubGroup(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Latitude */}
          <div>
            <label className="block text-sm mb-1">Latitude:</label>
            <input
              type="text"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Longitude */}
          <div>
            <label className="block text-sm mb-1">Longitude:</label>
            <input
              type="text"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm mb-1">Date:</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm mb-1">Time:</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full border px-3 py-2 rounded-md"
            />
          </div>
        </div>

        {/* Attachments */}
        <div className="mt-8">
          <h3 className="bg-gray-200 px-4 py-2 font-semibold rounded-t-md">
            Attachments
          </h3>
          <div className="p-4 border rounded-b-md">
            <FileUpload
              label="Upload File"
              accept="image/*,application/pdf"
              multiple
              onChange={(selected) => setFiles(selected)}
              fileSize="5MB"
            />

            {/* Preview uploaded images */}
            {files && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from(files).map((file, idx) => (
                  <div key={idx} className="border rounded-md overflow-hidden">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="h-32 w-full object-cover"
                    />
                    <p className="text-xs px-2 py-1 truncate">{file.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-end space-x-3">
          <button className="px-4 py-2 border rounded-md">Cancel</button>
          <button className="px-4 py-2 bg-[#19376D] text-white rounded-md">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewService;

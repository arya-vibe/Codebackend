import React from "react";

interface ViewTaskProps {
  task: {
    serviceName: string;
    checklistName: string;
    building: string;
    floor: string;
    unit: string;
    serviceGroup: string;
    serviceSubGroup: string;
    date: string;
    time: string;
    latitude: string;
    longitude: string;
  };
}

const ViewTask: React.FC<ViewTaskProps> = ({ task }) => {
  return (
    <div className="p-6">
      <div className="grid grid-cols-3 gap-6">
        {/* Service Name */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Service Name:
          </label>
          <input
            type="text"
            value={task.serviceName}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Checklist Name */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Checklist Name:
          </label>
          <input
            type="text"
            value={task.checklistName}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Select Building */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Select Building:
          </label>
          <input
            type="text"
            value={task.building}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Select Floor */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Select Floor:
          </label>
          <input
            type="text"
            value={task.floor}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Select Unit */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Select Unit:
          </label>
          <input
            type="text"
            value={task.unit}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Service Groups */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Service Groups:
          </label>
          <input
            type="text"
            value={task.serviceGroup}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Service Sub Groups */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Service Sub Groups:
          </label>
          <input
            type="text"
            value={task.serviceSubGroup}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Latitude */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Latitude:</label>
          <input
            type="text"
            value={task.latitude}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Longitude */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Longitude:</label>
          <input
            type="text"
            value={task.longitude}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Date:</label>
          <input
            type="text"
            value={task.date}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm text-gray-600 mb-1">Time:</label>
          <input
            type="text"
            value={task.time}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
          />
        </div>
      </div>
    </div>
  );
};

export default ViewTask;

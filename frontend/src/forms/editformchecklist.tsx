import React, { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TextInput from '../components/TextInput';
import Checkbox from '../components/Checkbox';
import DatePicker from '../components/DatePicker';
import { FiUpload } from 'react-icons/fi';
import Tabs from '../components/Tabs';
import ToggleSwitch from '../components/ToggleSwitch';

const EditFormChecklist = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    frequency: '',
    startDate: '',
    endDate: '',
    priorityLevel: '',
    serviceSubGroups: '',
    supervisors: '',
    supplier: '',
    group: '',
    answerType: '',
    lockOverdueTask: '',
    cronFrequency: '',
    cronHour: '',
    cronMinute: '',
  });

  const [questionName, setQuestionName] = useState('');
  const [questionGroup, setQuestionGroup] = useState('');
  const [questionAnswerType, setQuestionAnswerType] = useState('');
  const [mandatory, setMandatory] = useState(false);
  const [reading, setReading] = useState(false);
  const [helpText, setHelpText] = useState(false);
  const [questionDescription, setQuestionDescription] = useState('');
  const [multipleChoiceType, setMultipleChoiceType] = useState('');

  useEffect(() => {
    setFormData({
      name: 'Master Test Checklist',
      frequency: 'Daily',
      startDate: '26/11/2024',
      endDate: '26/11/2024',
      priorityLevel: 'High',
      serviceSubGroups: '',
      supervisors: '',
      supplier: 'Vibe',
      group: '',
      answerType: '',
      lockOverdueTask: '',
      cronFrequency: 'Day',
      cronHour: '0',
      cronMinute: '00',
    });
    setQuestionName('Technical');
    setQuestionGroup('Group1');
    setQuestionAnswerType('Input Box');
    setMandatory(true);
    setReading(false);
    setHelpText(false);
    setQuestionDescription('This is Question No 1');
    setMultipleChoiceType('');
  }, [id]);

  const handleChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.name in formData) {
      handleChange(e.target.name, e.target.value);
    } else {
      setQuestionDescription(e.target.value);
    }
  };

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleChange(e.target.name || 'date', e.target.value);
  };

  const handleQuestionNameChange = (e: ChangeEvent<HTMLInputElement>) => setQuestionName(e.target.value);
  const handleMandatoryChange = (e: { target: { name: string; value: boolean } }) => setMandatory(e.target.value);
  const handleReadingChange = (e: { target: { name: string; value: boolean } }) => setReading(e.target.value);
  const handleHelpTextChange = (e: { target: { name: string; value: boolean } }) => setHelpText(e.target.value);

  const handleSave = () => {
    console.log("Saving checklist data:", {
      formData,
      questionName,
      questionGroup,
      questionAnswerType,
      mandatory,
      reading,
      helpText,
      questionDescription,
      multipleChoiceType,
    });
    navigate('/softservice?tab=Checklist');
  };

  const mainAppTabs = [
    { key: 'Service', label: 'Service' },
    { key: 'Checklist', label: 'Checklist' },
    { key: 'Task', label: 'Task' },
  ];
  const activeMainAppTab = 'Checklist';

  const [toggles, setToggles] = useState({
    createNew: false,
    createTicket: false,
    weightage: false,
  });

  const handleToggle = (key: keyof typeof toggles, value: boolean) => {
    setToggles((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="p-6 bg-white rounded-md shadow-md w-full" style={{ fontFamily: "'PT Sans', sans-serif", color: 'gray' }}>
      <Tabs activeTab={activeMainAppTab} onTabChange={() => {}} tabs={mainAppTabs} />

      {/* Toggles */}
      <div className="grid grid-cols-3 gap-6">
        <div className="flex items-center justify-center gap-3">
          <p className="text-gray-700 font-medium">Create New</p>
          <ToggleSwitch checked={toggles.createNew} onChange={(val) => handleToggle("createNew", val)} />
        </div>
        <div className="flex items-center justify-center gap-3">
          <p className="text-gray-700 font-medium">Create Ticket</p>
          <ToggleSwitch checked={toggles.createTicket} onChange={(val) => handleToggle("createTicket", val)} />
        </div>
        <div className="flex items-center justify-center gap-3">
          <p className="text-gray-700 font-medium">Weightage</p>
          <ToggleSwitch checked={toggles.weightage} onChange={(val) => handleToggle("weightage", val)} />
        </div>
      </div>

      {/* Details Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-left mt-10">
        <TextInput label="Name:" value={formData.name} onChange={handleInputChange} name="name" />
        <TextInput label="Frequency:" value={formData.frequency} onChange={handleInputChange} name="frequency" />
        <DatePicker label="Start Date:" value={formData.startDate} onChange={handleDateChange} name="startDate" />
        <DatePicker label="End Date:" value={formData.endDate} onChange={handleDateChange} name="endDate" />
        <TextInput label="Priority Level:" value={formData.priorityLevel} onChange={handleInputChange} name="priorityLevel" />
        <TextInput label="Service Sub Groups:" value={formData.serviceSubGroups} onChange={handleInputChange} name="serviceSubGroups" />
      </div>

      {/* Add New Group (Questions) Section */}
      <p className="text-sm font-medium mb-4 text-left">Add New Group</p>
      <div className="border rounded-md p-4 mb-6 text-left">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <TextInput label="Enter Question Name" value={questionName} onChange={handleQuestionNameChange} name="questionName" />
          <TextInput label="Group" value={questionGroup} onChange={handleInputChange} name="questionGroup" />
          <TextInput label="Answer Type" value={questionAnswerType} onChange={handleInputChange} name="questionAnswerType" />
        </div>

        <div className="flex gap-4 mb-4 items-center text-left">
          <Checkbox label="Mandatory" checked={mandatory} onChange={handleMandatoryChange} name="mandatory" />
          <Checkbox label="Reading" checked={reading} onChange={handleReadingChange} name="reading" />
          <Checkbox label="Help Text" checked={helpText} onChange={handleHelpTextChange} name="helpText" />
        </div>

        <div className="flex gap-4 mb-4 items-center">
          <TextInput label="" value={questionDescription} onChange={handleInputChange} name="questionDescription" className="flex-1" />
          <div className="flex flex-col items-center justify-center border border-dashed border-gray-300 rounded p-2 text-gray-500 cursor-pointer h-full">
            <FiUpload className="text-xl mb-1" />
            <span className="text-sm">Click to Upload</span>
          </div>
        </div>

        <div className="mb-4">
          <TextInput label="Multiple Choice Question" value={multipleChoiceType} onChange={handleInputChange} name="multipleChoiceType" />
          <div className="flex flex-wrap gap-4 mt-4 items-center">
            <div className="flex items-center gap-2">
              <TextInput label="" value="" onChange={() => {}} name="mc-started" className="w-24" />
              <TextInput label="" value="P" onChange={() => {}} name="mc-started-select" className="w-12" />
            </div>
            <div className="flex items-center gap-2">
              <TextInput label="" value="" onChange={() => {}} name="mc-yes" className="w-24" />
              <TextInput label="" value="P" onChange={() => {}} name="mc-yes-select" className="w-12" />
            </div>
            <div className="flex items-center gap-2">
              <TextInput label="" value="" onChange={() => {}} name="mc-wip" className="w-24" />
              <TextInput label="" value="P" onChange={() => {}} name="mc-wip-select" className="w-12" />
            </div>
            <div className="flex items-center gap-2">
              <TextInput label="" value="" onChange={() => {}} name="mc-no" className="w-24" />
              <TextInput label="" value="N" onChange={() => {}} name="mc-no-select" className="w-12" />
            </div>
          </div>
        </div>

        <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition">
          Add Question
        </button>
      </div>

      {/* Schedules Section */}
      <h3 className="text-lg font-medium mb-4 text-left">Schedules</h3>
      <div className="border rounded-md p-4 mb-6 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
          <div>
            <p className="text-sm mb-2">Allowed time to submit</p>
            <div className="grid grid-cols-3 gap-2">
              <TextInput label="Hours" value="" onChange={() => {}} name="hours" />
              <TextInput label="Minutes" value="" onChange={() => {}} name="minutes" />
              <TextInput label="Seconds" value="" onChange={() => {}} name="seconds" />
            </div>
          </div>
          <TextInput label="Supervisors" value={formData.supervisors} onChange={handleInputChange} name="supervisors" />
          <div>
            <p className="text-sm mb-2">Extension Time</p>
            <div className="grid grid-cols-3 gap-2">
              <TextInput label="Hours" value="" onChange={() => {}} name="extHours" />
              <TextInput label="Minutes" value="" onChange={() => {}} name="extMinutes" />
              <TextInput label="Seconds" value="" onChange={() => {}} name="extSeconds" />
            </div>
          </div>
          <TextInput label="Supplier" value={formData.supplier} onChange={handleInputChange} name="supplier" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <TextInput label="Lock Overdue Task" value={formData.lockOverdueTask} onChange={handleInputChange} name="lockOverdueTask" />
        </div>

        <div className="border p-4 rounded-md border-dashed border-gray-300 mb-4">
          <p className="text-sm font-medium mb-2">Cron Setting</p>
          <div className="flex flex-wrap gap-2 items-center">
            <span>Every</span>
            <TextInput value={formData.cronFrequency} onChange={handleInputChange} name="cronFrequency" label='' />
            <span>at</span>
            <TextInput value={formData.cronHour} onChange={handleInputChange} name="cronHour" label='' />
            <span>:</span>
            <TextInput value={formData.cronMinute} onChange={handleInputChange} name="cronMinute" label='' />
            <button className="bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200 transition">
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="text-center mt-6">
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 text-lg transition"
          onClick={handleSave}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default EditFormChecklist;

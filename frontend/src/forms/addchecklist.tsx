import React, { useState } from "react";
import Select from "../components/Select";
import Toggle from "../components/ToggleSwitch";
import { Card } from "../components/Card";
import Checkbox from "../components/Checkbox";
import TextInput from "../components/TextInput";
import FileUpload from "../components/FileUpload";
import RadioButton from "../components/RadioButton";
import { FaPlus, FaTrash } from "react-icons/fa";
import { checklistsAPI } from "../api/apiService";

interface ChecklistFormProps {
  onSaveSuccess?: (newChecklist: any) => void;
}

type QuestionItem = {
  id: number;
  questionName: string;
  group: string;
  answerType: string;
  mandatory: boolean;
  reading: boolean;
  helpText: string;
  weightageValue?: string;   // 🆕 per-question weightage
  ratingsEnabled?: boolean;
};

const ChecklistForm: React.FC<ChecklistFormProps> = ({ onSaveSuccess }) => {
  // header toggles
  const [createNew, setCreateNew] = useState(false);
  const [createTicket, setCreateTicket] = useState(false);
//   // ✅ Weightage Inputs
// const [weightageValue, setWeightageValue] = useState("");
// const [qRatings, setQRatings] = useState(false);

// For individual question weightage toggle
const [questionWeightage, setQuestionWeightage] = useState(false);
const [weightageValue, setWeightageValue] = useState("");
const [qRatings, setQRatings] = useState(false);
const [weightage, setWeightage] = useState(false);



  const [category, setCategory] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
   const [level, setLevel] = useState("checklist");
  
  const categoryOptions = [
    { value: "hardware", label: "Hardware" },
    { value: "software", label: "Software" },
    { value: "network", label: "Network" },
  ];

  const assignedToOptions = [
    { value: "john", label: "John Doe" },
    { value: "jane", label: "Jane Smith" },
    { value: "team", label: "Support Team" },
  ];
  // main form
  const [form, setForm] = useState({
    name: "",
    template: "",
    startDate: "",
    endDate: "",
    frequency: "",
    priorityLevel: "",
    group: "",
    supervisors: "",
    supplier: "",
    lockOverdueTask: "",
     // 🆕 Add ticket fields
  assignedTo: "",
  category: "",
  checklistLevel: "",
  questionLevel: "",
  });

  // questions / groups
  const [questionName, setQuestionName] = useState("");
  const [questionGroup, setQuestionGroup] = useState("");
  const [answerType, setAnswerType] = useState("");
  const [qMandatory, setQMandatory] = useState(false);
  const [qReading, setQReading] = useState(false);
  const [qHelpTextEnabled, setQHelpTextEnabled] = useState(false); // ✅ checkbox state
  const [qHelpText, setQHelpText] = useState(""); // ✅ input text
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [nextQuestionId, setNextQuestionId] = useState(1);

  // schedules & multi-slot
  const [allowedDay, setAllowedDay] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [extensionDay, setExtensionDay] = useState("");
  const [extensionHours, setExtensionHours] = useState("");
  const [extensionMinutes, setExtensionMinutes] = useState("");
  // const [multiSlotMode, setMultiSlotMode] = useState<"minutes" | "hours" | "day" | "month">("minutes");
const [selectedMinute, setSelectedMinute] = useState("");
const [specificMinutes, setSpecificMinutes] = useState<string[]>([]);

//   const [minuteStart, setMinuteStart] = useState("");
//   const [minuteEnd, setMinuteEnd] = useState("");
//   const [hoursMode, setHoursMode] = useState(false);
// const [hourStart, setHourStart] = useState("");
// const [hourEnd, setHourEnd] = useState("");

// Multi slot mode selection (minutes/hours/day/month tabs)
  const [multiSlotMode, setMultiSlotMode] = useState<"minutes" | "hours" | "day" | "month">("minutes");

const [minutesMode, setMinutesMode] = useState<"range" | "specific">("range");
const [minuteStart, setMinuteStart] = useState("0");
const [minuteEnd, setMinuteEnd] = useState("59");
  // Hours mode
  const [hoursMode, setHoursMode] = useState<"range" | "specific">("range");
const [hourStart, setHourStart] = useState("0");
const [hourEnd, setHourEnd] = useState("23");

const [selectedHour, setSelectedHour] = useState("");
const [specificHours, setSpecificHours] = useState<string[]>([]);

  // Day mode
const [dayMode, setDayMode] = useState<"weekday" | "monthday">("weekday");

// For specific days of week
const [weekDays, setWeekDays] = useState<string[]>([]);

// For specific days of month
const [selectedMonthDay, setSelectedMonthDay] = useState("");
const [monthDays, setMonthDays] = useState<string[]>([]);

  // Month mode
 const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const [monthMode, setMonthMode] = useState<"specific" | "range">("specific");
const [specificMonths, setSpecificMonths] = useState<string[]>([]);
const [rangeStart, setRangeStart] = useState("Jan");
const [rangeEnd, setRangeEnd] = useState("Dec");

  // helper handlers
 const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };


  const handleAddQuestion = () => {
    if (!questionName.trim()) return;
    const newQ: QuestionItem = {
      id: nextQuestionId,
      questionName,
      group: questionGroup,
      answerType,
      mandatory: qMandatory,
      reading: qReading,
      helpText: qHelpTextEnabled ? qHelpText : "",
      weightageValue: weightage ? weightageValue : "",   // 🆕
      ratingsEnabled: weightage ? qRatings : false,
    };
    setQuestions(prev => [...prev, newQ]);
    setNextQuestionId(id => id + 1);
    // reset question inputs
    setQuestionName("");
    setQuestionGroup("");
    setAnswerType("");
    setQMandatory(false);
    setQReading(false);
    setQHelpTextEnabled(false);
    setQHelpText("");
    setWeightageValue("");
    setQRatings(false);
  };

  const handleRemoveQuestion = (id: number) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleSave = async () => {
    // 1. Group questions by their group name
    const questionGroups: { [key: string]: any[] } = {};
    questions.forEach(q => {
      const groupName = q.group || "Default Group";
      if (!questionGroups[groupName]) {
        questionGroups[groupName] = [];
      }
      questionGroups[groupName].push({
        question_text: q.questionName,
        input_type: q.answerType,
        mandatory: q.mandatory,
        reading: q.reading,
        help_text: q.helpText,
        upload_required: false, // default
      });
    });

    // 2. Format for serializer
    const groupsPayload = Object.keys(questionGroups).map(groupName => ({
      name: groupName,
      questions: questionGroups[groupName],
    }));

    // 3. Structure the payload
    const payload = {
      name: form.name,
      frequency: form.frequency,
      priority_level: form.priorityLevel,
      start_date: form.startDate,
      end_date: form.endDate,
      service_sub_group_id: form.group,
      create_ticket: createTicket,
      weightage: weightage ? 100 : 0,

      ticket_assigned_to: form.assignedTo || null,
      ticket_category: form.category,

      groups: groupsPayload,

      schedules: [
        {
          allowed_days: allowedDay || null,
          allowed_hours: hours || null,
          allowed_minutes: minutes || null,
          extension_days: extensionDay || null,
          extension_hours: extensionHours || null,
          extension_minutes: extensionMinutes || null,
          supervisor_ids: form.supervisors ? [form.supervisors] : [],
          supplier: form.supplier,
          lock_overdue_status: form.lockOverdueTask,
          multi_slot_type: multiSlotMode,
        },
      ],
    };

    try {
      const savedChecklist = await checklistsAPI.create(payload);
      alert("Checklist saved successfully!");

  if (onSaveSuccess) onSaveSuccess(savedChecklist); // 👈 FIX
} catch (err: any) {
  console.error("Failed to save checklist:", err);
  alert(`Error: ${err.message}`);
}

  };


  


  return (
    <div className="p-4 space-y-6 font-['PT Sans'] text-gray-700">
        {/* Header Toggles */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Create New</label>
          <Toggle checked={createNew} onChange={setCreateNew} />
        </div>
     {/* Toggle Switch */}
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium">Create Ticket</label>
        <Toggle checked={createTicket} onChange={setCreateTicket} />
      </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Weightage</label>
          <Toggle checked={weightage} onChange={setWeightage} />
        </div>
      </div>

      
      {/* Conditionally Render Ticket Options */}
      {createTicket && (
        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg border">
         {/* Radio Buttons */}
<RadioButton
  label="Ticket Level"
  name="ticketLevel"
  value={level}
  onChange={(e) => setLevel(e.target.value)}
  options={["Checklist Level", "Question Level"]}
/>


         <Select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  options={categoryOptions}
  placeholder="Select category"
/>

<Select
  value={assignedTo}
  onChange={(e) => setAssignedTo(e.target.value)}
  options={assignedToOptions}
  placeholder="Assign to"
/>

        </div>
      )}

      {/* Template and Details */}
      <Card className="p-4 space-y-4 shadow-md rounded-2xl">
        {/* ✅ Hide template select when createNew is true */}
        {!createNew && (
          <Select
            label="Select Template"
            name="template"
            options={[
              { value: "template1", label: "Template 1" },
              { value: "template2", label: "Template 2" },
            ]}
            value={form.template}
            onChange={handleSelectChange}
          />
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <TextInput label="Name" name="name" value={form.name} onChange={handleInputChange} placeholder="Name" />
          <Select
            label="Frequency"
            name="frequency"
            options={[
              { value: "Daily", label: "Daily" },
              { value: "Weekly", label: "Weekly" },
              { value: "Monthly", label: "Monthly" },
              { value: "Half Yearly", label: "Half Yearly" },
            ]}
            value={form.frequency}
            onChange={handleSelectChange}
          />
          <TextInput label="Start Date" name="startDate" type="date" value={form.startDate} onChange={handleInputChange} placeholder="Select date" />
          <TextInput label="End Date" name="endDate" type="date" value={form.endDate} onChange={handleInputChange} placeholder="Select date" />
          <Select
            label="Priority Level"
            name="priorityLevel"
            options={[
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Low", label: "Low" },
            ]}
            value={form.priorityLevel}
            onChange={handleSelectChange}
          />
          <Select
            label="Service Sub Groups"
            name="group"
            options={[
              { value: "group1", label: "Group 1" },
              { value: "group2", label: "Group 2" },
            ]}
            value={form.group}
            onChange={handleSelectChange}
          />
        </div>
      </Card>

      {/* Add New Group + Questions */}
      <Card className="p-4 space-y-4 shadow-md rounded-2xl">
        <h3 className="text-lg font-semibold">Add Questions</h3>

        <div className="grid grid-cols-3 gap-4">
          <TextInput label="Question Name" name="questionName" value={questionName} onChange={(e) => setQuestionName(e.target.value)} placeholder="Enter Question Name" />
          <Select
            label="Select Answer Type"
            name="answerType"
            options={[
              { value: "text", label: "Text" },
              { value: "number", label: "Number" },
              { value: "yesno", label: "Yes / No" },
            ]}
            value={answerType}
            onChange={(e) => setAnswerType(e.target.value)}
          />
        </div>

       <div className="flex items-center gap-6">
  <Checkbox name="mandatory" label="Mandatory" checked={qMandatory} onChange={(val: any) => setQMandatory(Boolean(val?.target?.checked ?? val))} />
  <Checkbox name="reading" label="Reading" checked={qReading} onChange={(val: any) => setQReading(Boolean(val?.target?.checked ?? val))} />
  <Checkbox
    name="helptext"
    label="Help Text"
    checked={qHelpTextEnabled}
    onChange={(val: any) =>
      setQHelpTextEnabled(Boolean(val?.target?.checked ?? val))
    }
  />


{weightage && (
  <div className="flex flex-col gap-3 mt-2">
    <TextInput
      label="Weightage Value"
      name="weightageValue"
      value={weightageValue}
      onChange={(e) => setWeightageValue(e.target.value)}
      placeholder="Enter weightage"
    />

    <Checkbox
      name="ratings"
      label="Enable Ratings"
      checked={qRatings}
      onChange={(val: any) =>
        setQRatings(Boolean(val?.target?.checked ?? val))
      }
    />
  </div>
)}


        {/* ✅ Help Text Input + Upload */}
 {qHelpTextEnabled && (
  <div className="flex flex-col gap-3 mt-2">
    <TextInput
      label="Help Text"
      name="helpText"
      value={qHelpText}
      onChange={(e) => setQHelpText(e.target.value)}
    />

    <FileUpload
      label="Attach File"
      accept=".pdf,.docx,.jpg,.png"
      fileSize="5MB"
      onChange={(files) => {
        if (files && files.length > 0) {
          console.log("Selected file:", files[0]); // or save in state
        }
      }}
    />
  </div>
        )}

        <div className="flex gap-3">
          <button type="button" onClick={handleAddQuestion} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Add Question</button>
        </div>

</div>

        {/* show added questions */}
        {questions.length > 0 && (
          <div className="mt-3">
            <h4 className="font-medium mb-2">Questions</h4>
            <ul className="space-y-2">
              {questions.map(q => (
                <li key={q.id} className="flex justify-between items-center border rounded p-2">
                  <div>
                    <div className="font-medium">{q.questionName}</div>
                    <div className="text-xs text-gray-500">Group: {q.group || "-"} • Type: {q.answerType || "-"}
                       {weightage && (
      <>
        {" • "}Weightage: {q.weightageValue || "N/A"}
        {" • "}Ratings: {q.ratingsEnabled ? "Enabled" : "Disabled"}
      </>
    )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleRemoveQuestion(q.id)} className="text-sm text-red-600">Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      {/* Schedules Section */}
      <Card className="p-4 space-y-4 shadow-md rounded-2xl">
        <h3 className="text-lg font-semibold">Schedules</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <TextInput label="Allowed Day" name="allowedDay" value={allowedDay} onChange={(e) => setAllowedDay(e.target.value)} placeholder="Allowed Day" />
          <TextInput label="Hours" name="hours" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="Enter Hours" />
          <TextInput label="Minutes" name="minutes" value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="Enter Minutes" />
          <Select label="Select Supervisors" name="supervisors" options={[{value:'john', label:'John'},{value:'jane',label:'Jane'}]} value={form.supervisors} onChange={handleSelectChange} />
          <TextInput label="Extension Day" name="extensionDay" value={extensionDay} onChange={(e) => setExtensionDay(e.target.value)} placeholder="Extension Day" />
          <TextInput label="Extension Hours" name="extensionHours" value={extensionHours} onChange={(e) => setExtensionHours(e.target.value)} placeholder="Enter Hours" />
          <TextInput label="Extension Minutes" name="extensionMinutes" value={extensionMinutes} onChange={(e) => setExtensionMinutes(e.target.value)} placeholder="Enter Minutes" />
          <Select label="Select Supplier" name="supplier" options={[{value:'supplier1',label:'Supplier 1'}]} value={form.supplier} onChange={handleSelectChange} />
        </div>

        <Select
          label="Lock Overdue Task"
          name="lockOverdueTask"
          options={[
            { value: "locked", label: "Locked" },
            { value: "unlocked", label: "Unlocked" },
          ]}
          value={form.lockOverdueTask}
          onChange={handleSelectChange}
        />

       {/* Multi Slot Selection */}
 <div className="border rounded-lg p-4 space-y-4">
      <h4 className="font-semibold">Multi Slot Selection</h4>

      {/* Tabs for Minutes/Hours/Day/Month */}
      <div className="flex gap-4">
        <button
          type="button"
          className={`px-4 py-1 border rounded-lg ${multiSlotMode === "minutes" ? "bg-gray-200" : ""}`}
          onClick={() => setMultiSlotMode("minutes")}
        >
          Minutes
        </button>
        <button
          type="button"
          className={`px-4 py-1 border rounded-lg ${multiSlotMode === "hours" ? "bg-gray-200" : ""}`}
          onClick={() => setMultiSlotMode("hours")}
        >
          Hours
        </button>
        <button
          type="button"
          className={`px-4 py-1 border rounded-lg ${multiSlotMode === "day" ? "bg-gray-200" : ""}`}
          onClick={() => setMultiSlotMode("day")}
        >
          Day
        </button>
        <button
          type="button"
          className={`px-4 py-1 border rounded-lg ${multiSlotMode === "month" ? "bg-gray-200" : ""}`}
          onClick={() => setMultiSlotMode("month")}
        >
          Month
        </button>
      </div>

      {/* Minutes */}
      {multiSlotMode === "minutes" && (
  <div className="p-3 rounded shadow bg-white">
    {/* Radio options */}
    <div className="flex items-center gap-6 mb-3">
      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="minutesMode"
          checked={minutesMode === "range"}
          onChange={() => setMinutesMode("range")}
        />
        <span>Every minute between</span>
      </label>

      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="minutesMode"
          checked={minutesMode === "specific"}
          onChange={() => setMinutesMode("specific")}
        />
        <span>Specific Minute</span>
      </label>
    </div>

    {/* Range mode */}
    {minutesMode === "range" && (
      <div className="flex items-center gap-2">
        <span>Every minute between minute</span>
        <select
          value={minuteStart}
          onChange={(e) => setMinuteStart(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {Array.from({ length: 60 }).map((_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <span>and</span>
        <select
          value={minuteEnd}
          onChange={(e) => setMinuteEnd(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {Array.from({ length: 60 }).map((_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="ml-2 px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          +
        </button>
      </div>
    )}

    {/* Specific minutes mode */}
    {minutesMode === "specific" && (
      <div className="mt-2 flex items-center gap-2">
        <span>Specific minute (Choose one or more)</span>
        <select
          value={selectedMinute}
          onChange={(e) => setSelectedMinute(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {Array.from({ length: 60 }).map((_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            if (
              selectedMinute &&
              !specificMinutes.includes(selectedMinute)
            ) {
              setSpecificMinutes([...specificMinutes, selectedMinute]);
            }
          }}
          className="ml-2 px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          +
        </button>
      </div>
    )}

    {/* Show added specific minutes */}
    {minutesMode === "specific" && specificMinutes.length > 0 && (
      <div className="mt-2 flex flex-wrap gap-2">
        {specificMinutes.map((m, idx) => (
          <span
            key={idx}
            className="px-2 py-1 bg-blue-100 text-blue-700 rounded flex items-center gap-1"
          >
            {m}
            <button
              type="button"
              onClick={() =>
                setSpecificMinutes(
                  specificMinutes.filter((val) => val !== m)
                )
              }
              className="text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    )}
  </div>
)}



      {/* Hours */}
      {/* Hours */}
{multiSlotMode === "hours" && (
  <div className="p-3 rounded shadow bg-white">
    {/* Radio options */}
    <div className="flex items-center gap-6 mb-3">
      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="hoursMode"
          checked={hoursMode === "range"}
          onChange={() => setHoursMode("range")}
        />
        <span>Every hour between</span>
      </label>

      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="hoursMode"
          checked={hoursMode === "specific"}
          onChange={() => setHoursMode("specific")}
        />
        <span>Specific Hour</span>
      </label>
    </div>

    {/* Range mode */}
    {hoursMode === "range" && (
      <div className="flex items-center gap-2">
        <span>Every hour between hour</span>
        <select
          value={hourStart}
          onChange={(e) => setHourStart(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <span>and</span>
        <select
          value={hourEnd}
          onChange={(e) => setHourEnd(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="ml-2 px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          +
        </button>
      </div>
    )}

    {/* Specific hours mode */}
    {hoursMode === "specific" && (
      <div className="mt-2 flex items-center gap-2">
        <span>Specific hour (Choose one or more)</span>
        <select
          value={selectedHour}
          onChange={(e) => setSelectedHour(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            if (selectedHour && !specificHours.includes(selectedHour)) {
              setSpecificHours([...specificHours, selectedHour]);
            }
          }}
          className="ml-2 px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          +
        </button>
      </div>
    )}

    {/* Show added specific hours */}
    {hoursMode === "specific" && specificHours.length > 0 && (
      <div className="mt-2 flex flex-wrap gap-2">
        {specificHours.map((h, idx) => (
          <span
            key={idx}
            className="px-2 py-1 bg-green-100 text-green-700 rounded flex items-center gap-1"
          >
            {h}
            <button
              type="button"
              onClick={() =>
                setSpecificHours(specificHours.filter((val) => val !== h))
              }
              className="text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    )}
  </div>
)}

     {/* Day */}
{multiSlotMode === "day" && (
  <div className="p-3 rounded shadow bg-white">
    {/* Radio options */}
    <div className="flex items-center gap-6 mb-3">
      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="dayMode"
          checked={dayMode === "weekday"}
          onChange={() => setDayMode("weekday")}
        />
        <span>Specific day of week (choose one or many)</span>
      </label>

      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="dayMode"
          checked={dayMode === "monthday"}
          onChange={() => setDayMode("monthday")}
        />
        <span>Specific day of month (choose one or many)</span>
      </label>
    </div>

    {/* Day of week mode */}
    {dayMode === "weekday" && (
      <div className="flex flex-wrap gap-4">
        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(
          (d) => (
            <label key={d} className="flex items-center gap-1">
              <input
                type="checkbox"
                value={d}
                checked={weekDays.includes(d)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setWeekDays([...weekDays, d]);
                  } else {
                    setWeekDays(weekDays.filter((day) => day !== d));
                  }
                }}
              />
              {d}
            </label>
          )
        )}
      </div>
    )}

    {/* Day of month mode */}
    {dayMode === "monthday" && (
      <div className="mt-2 flex items-center gap-2">
        <span>Specific day of month (choose one or many)</span>
        <select
          value={selectedMonthDay}
          onChange={(e) => setSelectedMonthDay(e.target.value)}
          className="border rounded px-2 py-1"
        >
          {Array.from({ length: 31 }).map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            if (
              selectedMonthDay &&
              !monthDays.includes(selectedMonthDay)
            ) {
              setMonthDays([...monthDays, selectedMonthDay]);
            }
          }}
          className="ml-2 px-2 py-1 rounded bg-gray-200 hover:bg-gray-300"
        >
          +
        </button>
      </div>
    )}

    {/* Show added month days */}
    {dayMode === "monthday" && monthDays.length > 0 && (
      <div className="mt-2 flex flex-wrap gap-2">
        {monthDays.map((d, idx) => (
          <span
            key={idx}
            className="px-2 py-1 bg-purple-100 text-purple-700 rounded flex items-center gap-1"
          >
            {d}
            <button
              type="button"
              onClick={() =>
                setMonthDays(monthDays.filter((val) => val !== d))
              }
              className="text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    )}
  </div>
)}


    {/* Month */}
{multiSlotMode === "month" && (
  <>
    {/* Specific Month */}
    <div className="flex flex-col gap-2 mb-3">
      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="monthMode"
          checked={monthMode === "specific"}
          onChange={() => setMonthMode("specific")}
        />
        <span>Specific month (choose one or more)</span>
      </label>

      {monthMode === "specific" && (
        <div className="flex gap-3 flex-wrap ml-6">
          {months.map((m) => (
            <label key={m} className="flex items-center gap-1">
              <input
                type="checkbox"
                value={m}
                checked={specificMonths.includes(m)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSpecificMonths([...specificMonths, m]);
                  } else {
                    setSpecificMonths(
                      specificMonths.filter((val) => val !== m)
                    );
                  }
                }}
              />
              {m}
            </label>
          ))}
        </div>
      )}
    </div>

    {/* Month Range */}
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2">
        <input
          type="radio"
          name="monthMode"
          checked={monthMode === "range"}
          onChange={() => setMonthMode("range")}
        />
        <span>Every month between</span>
      </label>

      {monthMode === "range" && (
        <div className="flex items-center gap-2 ml-6">
          <select
            value={rangeStart}
            onChange={(e) => setRangeStart(e.target.value)}
            className="border rounded px-2 py-1"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <span>and</span>
          <select
            value={rangeEnd}
            onChange={(e) => setRangeEnd(e.target.value)}
            className="border rounded px-2 py-1"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  </>
)}


    
    </div>
      </Card>
      {/* Save Button */}
       <div className="flex justify-center">
        {createNew ? (
          <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded-lg">Save</button>
        ) : form.template ? (
          <button onClick={handleSave} className="px-6 py-2 bg-green-600 text-white rounded-lg">Update</button>
        ) : null}
      </div>
    </div>
  );
}; 


export default ChecklistForm;

import React, { useState } from 'react';
import TextInput from '../components/TextInput';
import Checkbox from '../components/Checkbox';
import { FiUpload } from 'react-icons/fi';

const ViewFormChecklist = () => {
  const [questionName, setQuestionName] = useState('');
  const [group, setGroup] = useState('');
  const [answerType, setAnswerType] = useState('');
  const [mandatory, setMandatory] = useState(false);
  const [reading, setReading] = useState(false);
  const [helpText, setHelpText] = useState(false);
  const [questionDescription, setQuestionDescription] = useState('');
  const [multipleChoiceType, setMultipleChoiceType] = useState('');

  return (
    <div style={{ fontFamily: "'PT Sans', sans-serif", color: 'gray' }}>
      <p className="text-sm font-medium mb-4 text-left">Add New Group</p>

      <div className="p-4 border rounded-md mb-6 text-left">
        {/* Top row of inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 text-left">
          <TextInput
            label="Enter Question Name"
            value={questionName}
            onChange={(e) => setQuestionName(e.target.value)}
            name="questionName"
          />

          <input
            type="text"
            placeholder="Group1"
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />

          <input
            type="text"
            placeholder="Input Box"
            value={answerType}
            onChange={(e) => setAnswerType(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
        </div>

        {/* Checkboxes and upload area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 items-start text-left">
          <div className="flex gap-4">
            <Checkbox
              label="Mandatory"
              checked={mandatory}
              onChange={() => setMandatory(!mandatory)}
              name="mandatory"
            />
            <Checkbox
              label="Reading"
              checked={reading}
              onChange={() => setReading(!reading)}
              name="reading"
            />
            <Checkbox
              label="Help Text"
              checked={helpText}
              onChange={() => setHelpText(!helpText)}
              name="helpText"
            />
          </div>

          {/* File upload placeholder */}
          <div className="flex flex-col items-center justify-center border border-dashed border-gray-300 rounded p-4 text-gray-500 cursor-pointer">
            <FiUpload className="text-2xl mb-1" />
            <span>Click to Upload</span>
          </div>
        </div>

        {/* Question description input */}
        <div className="mb-4">
          <TextInput
            label=""
            placeholder="This is Question No 1"
            value={questionDescription}
            onChange={(e) => setQuestionDescription(e.target.value)}
            name="questionDescription"
          />
        </div>

        {/* Multiple choice section */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Multiple Choice Question"
            value={multipleChoiceType}
            onChange={(e) => setMultipleChoiceType(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />

          <div className="flex flex-wrap gap-4 mt-4 items-center text-left">
            {/* Example multiple choice inputs */}
            <div className="flex items-center gap-2">
              <TextInput
                label=""
                placeholder="Started"
                value=""
                onChange={() => {}}
                name="mc-started"
                className="w-24"
              />
              <input
                type="text"
                placeholder="P/N"
                value="P"
                onChange={() => {}}
                className="border px-2 py-1 rounded w-16"
              />
            </div>

            <div className="flex items-center gap-2">
              <TextInput
                label=""
                placeholder="Yes"
                value=""
                onChange={() => {}}
                name="mc-yes"
                className="w-24"
              />
              <input
                type="text"
                placeholder="P/N"
                value="P"
                onChange={() => {}}
                className="border px-2 py-1 rounded w-16"
              />
            </div>

            <div className="flex items-center gap-2">
              <TextInput
                label=""
                placeholder="Work In Progress"
                value=""
                onChange={() => {}}
                name="mc-wip"
                className="w-32"
              />
              <input
                type="text"
                placeholder="P/N"
                value="P"
                onChange={() => {}}
                className="border px-2 py-1 rounded w-16"
              />
            </div>

            <div className="flex items-center gap-2">
              <TextInput
                label=""
                placeholder="No"
                value=""
                onChange={() => {}}
                name="mc-no"
                className="w-24"
              />
              <input
                type="text"
                placeholder="P/N"
                value="N"
                onChange={() => {}}
                className="border px-2 py-1 rounded w-16"
              />
            </div>
          </div>
        </div>

        {/* Add Question Button */}
        <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition">
          Add Question
        </button>
      </div>
    </div>
  );
};

export default ViewFormChecklist;

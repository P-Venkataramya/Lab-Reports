import React from 'react';

const FilterBar = ({ labs, testNames, selectedLab, selectedTest, onLabChange, onTestChange }) => {
  return (
    <div className="bg-gray-100 p-4 flex flex-wrap gap-4">
      {/* Lab Filter */}
      <select className="p-2 border rounded" value={selectedLab} onChange={onLabChange}>
        <option value="">All Labs</option>
        {labs.map((lab, index) => (
          <option key={index} value={lab}>
            {lab}
          </option>
        ))}
      </select>

      {/* Test Name Filter */}
      <select className="p-2 border rounded" value={selectedTest} onChange={onTestChange}>
        <option value="">All Test Names</option>
        {testNames.map((test, index) => (
          <option key={index} value={test}>
            {test}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;

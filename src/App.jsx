import React, { useState } from 'react';
import data from './data/data.json';
import FilterBar from './components/FilterBar';
import Login from './components/Login';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


function App() {
  const [selectedLab, setSelectedLab] = useState('');
  const [selectedTest, setSelectedTest] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchText, setSearchText] = useState('');

   // CSV download handler — move this **inside** App so it can use filteredData
  const handleDownloadCSV = () => {
    const csvContent = [
      ['Patient Name', 'Date', 'Test Name', 'Value', 'Unit'],
      ...filteredData.map(item => [
        item.PatientName,
        item.Date,
        item.TestName,
        item.Value,
        item.Unit,
      ])
    ]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'lab_reports.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Get unique labs and test names
  const uniqueLabs = [...new Set(data.map(item => item.LabName))];
  const uniqueTests = [...new Set(data.map(item => item.TestName))];

  // Filter logic
  const filteredData = data.filter(item => {
    const matchLab = selectedLab === '' || item.LabName === selectedLab;
    const matchTest = selectedTest === '' || item.TestName === selectedTest;
    const matchSearch = searchText === '' || item.PatientName.toLowerCase().includes(searchText.toLowerCase());
    return matchLab && matchTest && matchSearch;
  });

 

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Login view
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Lab Reports</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => window.print()}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Print
        </button>
        <button
          onClick={handleDownloadCSV}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Download CSV
        </button>
      </div>

      {/* Filters */}
      <FilterBar
        labs={uniqueLabs}
        testNames={uniqueTests}
        selectedLab={selectedLab}
        selectedTest={selectedTest}
        onLabChange={(e) => setSelectedLab(e.target.value)}
        onTestChange={(e) => setSelectedTest(e.target.value)}
      />

      {/* Search */}
      <input
        type="text"
        placeholder="Search by patient name..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="border p-2 mt-4 mb-4 block"
      /> 

      <h2>Test Values Trend</h2>
<ResponsiveContainer width="100%" height={300}>
  <LineChart
    data={filteredData}
    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="Date" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line
      type="monotone"
      dataKey="Value"
      stroke="#8884d8"
      activeDot={{ r: 8 }}
    />
  </LineChart>
</ResponsiveContainer>


      {/* Table */}
      <table className="w-full border-collapse">
        
          <thead>
  <tr className="text-left border-b bg-gray-100">
    <th>Patient Name</th>
    <th>Date</th>
    <th>Test Name</th>
    <th>Value</th>
    <th>Unit</th>
    <th>Low</th>
    <th>High</th>
  </tr>


        </thead>
       <tbody>
  {filteredData.map((entry, index) => (
    <tr key={index}>
      <td>{entry["Patient Name"]}</td>
      <td>{entry.Date}</td>
      <td>{entry["Test Name"]}</td>
      <td
  style={{
    color:
      Number(entry.Value) < Number(entry.Low)
        ? "red"
        : Number(entry.Value) > Number(entry.High)
        ? "orange"
        : "black",
  }}
>
  {entry.Value}
</td>

      <td>{entry.Unit}</td>
      <td>{entry.Low}</td>
      <td>{entry.High}</td>
    </tr>
  ))}
</tbody>


      </table>

      {filteredData.length === 0 && (
        <p className="mt-4 text-red-500">No matching reports found.</p>
      )}
    </div>
  );
}

export default App;


      
    
 




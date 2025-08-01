import React from "react";

const testData = [
  {
    lab: "SRL",
    testName: "Hemoglobin",
    value: 12.4,
    unit: "g/dL",
    timestamp: "2022-01-01",
  },
  {
    lab: "Lal Pathlabs",
    testName: "Hemoglobin",
    value: 13.2,
    unit: "g/dL",
    timestamp: "2022-01-05",
  },
  {
    lab: "Thyrocare",
    testName: "Hemoglobin",
    value: 13.5,
    unit: "g/dL",
    timestamp: "2022-01-10",
  },
  {
    lab: "SRL",
    testName: "Vitamin D",
    value: 20,
    unit: "ng/mL",
    timestamp: "2022-01-03",
  },
  {
    lab: "Lal Pathlabs",
    testName: "Vitamin D",
    value: 30,
    unit: "ng/mL",
    timestamp: "2022-01-07",
  },
  {
    lab: "Thyrocare",
    testName: "Vitamin D",
    value: 28,
    unit: "ng/mL",
    timestamp: "2022-01-12",
  },
];

const TableView = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Test Data Table</h2>
      <table className="w-full border border-gray-200 rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="text-left p-2">Lab</th>
            <th className="text-left p-2">Test Name</th>
            <th className="text-left p-2">Value</th>
            <th className="text-left p-2">Unit</th>
            <th className="text-left p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {testData.map((row, index) => (
            <tr key={index} className="border-t">
              <td className="p-2">{row.lab}</td>
              <td className="p-2">{row.testName}</td>
              <td className="p-2">{row.value}</td>
              <td className="p-2">{row.unit}</td>
              <td className="p-2">{row.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableView;

import React from "react";

type TableProps = {
  columns: string[];
  data: any[];
  renderRow: (row: any, idx: number) => React.ReactNode;
};

export default function SectionTable({ columns, data, renderRow }: TableProps) {
  return (
    <table className="min-w-full border border-gray-300 my-4">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col} className="px-4 py-2 border-b bg-gray-100 text-left">{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(renderRow)}
      </tbody>
    </table>
  );
} 
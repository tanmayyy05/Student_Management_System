const Table = ({ columns, rows, getRowKey }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full divide-y divide-slate-200">
      <thead className="bg-slate-50">
        <tr>
          {columns.map((column) => (
            <th key={column.key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-normal text-slate-500">
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100 bg-white">
        {rows.map((row) => (
          <tr key={getRowKey(row)} className="hover:bg-slate-50">
            {columns.map((column) => (
              <td key={column.key} className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">
                {column.render ? column.render(row) : row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Table;

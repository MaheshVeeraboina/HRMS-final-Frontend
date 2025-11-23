const EmployeeModal = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Employee Details</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-700">Name</label>
              <p className="text-sm text-gray-900">{employee.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <p className="text-sm text-gray-900">{employee.email}</p>
            </div>
            {employee.position && (
              <div>
                <label className="text-sm font-medium text-gray-700">Position</label>
                <p className="text-sm text-gray-900">{employee.position}</p>
              </div>
            )}
            {employee.teams && employee.teams.length > 0 && (
              <div>
                <label className="text-sm font-medium text-gray-700">Teams</label>
                <div className="mt-1">
                  {employee.teams.map((team) => (
                    <span
                      key={team.id}
                      className="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded mr-2 mb-2"
                    >
                      {team.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="mt-4">
            <button
              onClick={onClose}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;


const TeamModal = ({ team, onClose }) => {
  if (!team) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Team Details</h3>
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
              <p className="text-sm text-gray-900">{team.name}</p>
            </div>
            {team.description && (
              <div>
                <label className="text-sm font-medium text-gray-700">Description</label>
                <p className="text-sm text-gray-900">{team.description}</p>
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-700">Members</label>
              {team.employees && team.employees.length > 0 ? (
                <ul className="mt-1 space-y-1">
                  {team.employees.map((employee) => (
                    <li key={employee.id} className="text-sm text-gray-900">
                      • {employee.name} ({employee.email})
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No members assigned</p>
              )}
            </div>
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

export default TeamModal;


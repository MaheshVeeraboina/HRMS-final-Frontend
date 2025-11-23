import { useEffect, useState } from 'react';
import { getEmployees, getTeams, assignEmployeeToTeam, removeEmployeeFromTeam } from '../services/api';

const TeamAssignments = () => {
  const [employees, setEmployees] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [employeesRes, teamsRes] = await Promise.all([
        getEmployees(),
        getTeams()
      ]);
      setEmployees(employeesRes.data);
      setTeams(teamsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async (teamId, employeeId) => {
    try {
      await assignEmployeeToTeam(teamId, employeeId);
      await fetchData();
      alert('Employee assigned to team successfully');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to assign employee');
    }
  };

  const handleRemove = async (teamId, employeeId) => {
    if (!window.confirm('Remove this employee from the team?')) {
      return;
    }

    try {
      await removeEmployeeFromTeam(teamId, employeeId);
      await fetchData();
      alert('Employee removed from team successfully');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to remove employee');
    }
  };

  const getTeamEmployees = (teamId) => {
    return employees.filter(emp => 
      emp.teams && emp.teams.some(t => t.id === teamId)
    );
  };

  const getUnassignedEmployees = (teamId) => {
    return employees.filter(emp => 
      !emp.teams || !emp.teams.some(t => t.id === teamId)
    );
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Team Assignments</h1>
        <p className="mt-2 text-gray-600">Manage employee-team assignments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Teams List */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Teams</h2>
          <div className="space-y-2">
            {teams.map((team) => (
              <button
                key={team.id}
                onClick={() => setSelectedTeam(team)}
                className={`w-full text-left px-4 py-3 rounded-md border-2 transition-colors ${
                  selectedTeam?.id === team.id
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-gray-900">{team.name}</div>
                <div className="text-sm text-gray-500">
                  {getTeamEmployees(team.id).length} member{getTeamEmployees(team.id).length !== 1 ? 's' : ''}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Team Details and Assignment */}
        <div className="bg-white shadow rounded-lg p-6">
          {selectedTeam ? (
            <>
              <div className="mb-4">
                <h2 className="text-xl font-semibold">{selectedTeam.name}</h2>
                {selectedTeam.description && (
                  <p className="text-sm text-gray-600 mt-1">{selectedTeam.description}</p>
                )}
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Current Members</h3>
                <div className="space-y-2">
                  {getTeamEmployees(selectedTeam.id).length === 0 ? (
                    <p className="text-sm text-gray-500">No members assigned</p>
                  ) : (
                    getTeamEmployees(selectedTeam.id).map((employee) => (
                      <div
                        key={employee.id}
                        className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-md"
                      >
                        <div>
                          <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                          <div className="text-xs text-gray-500">{employee.email}</div>
                        </div>
                        <button
                          onClick={() => handleRemove(selectedTeam.id, employee.id)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Add Member</h3>
                <select
                  value={selectedEmployee || ''}
                  onChange={(e) => setSelectedEmployee(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-2 bg-white text-gray-900"
                >
                  <option value="">Select an employee...</option>
                  {getUnassignedEmployees(selectedTeam.id).map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name} ({employee.email})
                    </option>
                  ))}
                </select>
                {getUnassignedEmployees(selectedTeam.id).length === 0 && (
                  <p className="text-xs text-gray-500">All employees are already assigned</p>
                )}
                <button
                  onClick={() => {
                    if (selectedEmployee) {
                      handleAssign(selectedTeam.id, selectedEmployee);
                      setSelectedEmployee(null);
                    }
                  }}
                  disabled={!selectedEmployee}
                  className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  Assign to Team
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-500">
              Select a team to manage assignments
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamAssignments;


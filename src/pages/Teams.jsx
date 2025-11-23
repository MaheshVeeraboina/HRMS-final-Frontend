import { useEffect, useState } from 'react';
import { getTeams, createTeam, updateTeam, deleteTeam } from '../services/api';
import TeamForm from '../components/TeamForm';
import TeamModal from '../components/TeamModal';

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await getTeams();
      setTeams(response.data);
    } catch (error) {
      console.error('Error fetching teams:', error);
      alert('Failed to fetch teams');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (teamData) => {
    try {
      await createTeam(teamData);
      await fetchTeams();
      setShowForm(false);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create team');
      throw error;
    }
  };

  const handleUpdate = async (id, teamData) => {
    try {
      await updateTeam(id, teamData);
      await fetchTeams();
      setEditingTeam(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update team');
      throw error;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this team?')) {
      return;
    }

    try {
      await deleteTeam(id);
      await fetchTeams();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete team');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Teams</h1>
          <p className="mt-2 text-gray-600">Manage your organization's teams</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          + Add Team
        </button>
      </div>

      {showForm && (
        <TeamForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingTeam && (
        <TeamForm
          team={editingTeam}
          onSubmit={(data) => handleUpdate(editingTeam.id, data)}
          onCancel={() => setEditingTeam(null)}
        />
      )}

      {selectedTeam && (
        <TeamModal
          team={selectedTeam}
          onClose={() => setSelectedTeam(null)}
        />
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teams.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No teams found. Create your first team to get started.
          </div>
        ) : (
          teams.map((team) => (
            <div key={team.id} className="bg-white shadow rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{team.name}</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedTeam(team)}
                    className="text-indigo-600 hover:text-indigo-900 text-sm"
                  >
                    View
                  </button>
                  <button
                    onClick={() => setEditingTeam(team)}
                    className="text-blue-600 hover:text-blue-900 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(team.id)}
                    className="text-red-600 hover:text-red-900 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
              {team.description && (
                <p className="text-sm text-gray-600 mb-4">{team.description}</p>
              )}
              <div className="text-sm text-gray-500">
                {team.employees?.length || 0} member{team.employees?.length !== 1 ? 's' : ''}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Teams;


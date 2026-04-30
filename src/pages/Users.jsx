import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await fetch('https://dummyjson.com/users');
      const data = await response.json();
      setUsers(data.users);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching users:', error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, [fetchUsers]);

  const deleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await fetch(`https://dummyjson.com/users/${id}`, {
          method: 'DELETE',
        });
        setUsers(users.filter(user => user.id !== id));
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Users List</h1>
      <Link to="/add-user" style={{ backgroundColor: '#007bff', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '5px', marginBottom: '20px', display: 'inline-block' }}>
        Add New User
      </Link>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', border: '1px solid #ddd' }}>
        <thead>
          <tr>
            <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>First Name</th>
            <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>Last Name</th>
            <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>Email</th>
            <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>Phone</th>
            <th style={{ padding: '10px', borderBottom: '1px solid #ddd', textAlign: 'left' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{user.firstName}</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{user.lastName}</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{user.email}</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>{user.phone}</td>
              <td style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
                <Link to={`/edit-user/${user.id}`} style={{ backgroundColor: '#ffc107', color: 'white', padding: '5px 10px', textDecoration: 'none', borderRadius: '3px', marginRight: '10px' }}>
                  Edit
                </Link>
                <button onClick={() => deleteUser(user.id)} style={{ backgroundColor: '#dc3545', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
import { useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';

const AddUser = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await fetch('https://dummyjson.com/users/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      navigate('/');
    } catch (error) {
      console.error('Error adding user:', error);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Add New User</h1>
      <UserForm onSubmit={handleSubmit} buttonText="Add User" />
    </div>
  );
};

export default AddUser;
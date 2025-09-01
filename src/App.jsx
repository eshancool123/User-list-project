import { useState, useEffect } from 'react';
import './App.css'; // We will add styles here

// A separate component for the User Card
const UserCard = ({ user }) => {
  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p>
    </div>
  );
};

function App() {
  // State to hold the list of users from the API
  const [users, setUsers] = useState([]);
  // State to manage the loading message visibility
  const [loading, setLoading] = useState(true);
  // State to hold any potential errors
  const [error, setError] = useState(null);

  // useEffect runs after the component mounts.
  // The empty array [] as the second argument means it will only run once.
  useEffect(() => {
    // Define an async function to fetch data
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data); // Put the fetched data into our state
      } catch (e) {
        setError(e.message); // If an error occurs, save the error message
      } finally {
        setLoading(false); // Hide the loading message, regardless of success or error
      }
    };

    fetchUsers(); // Call the function to start fetching
  }, []); // The empty dependency array ensures this effect runs only once

  return (
    <div className="App">
      <h1>User List</h1>
      <div className="container">
        {/* Conditional Rendering: Show a message based on the state */}
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">Error: {error}</p>}
        
        {/* If not loading and no error, map over the users and display them */}
        {!loading && !error && (
          <div className="cards-grid">
            {users.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
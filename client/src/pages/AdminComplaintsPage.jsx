// client/src/pages/AdminComplaintsPage.jsx
import { useEffect, useState } from 'react';
import { complaintsApi } from '../api/complaintsApi';

const AdminComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await complaintsApi.fetchAll();
        setComplaints(data);
      } catch (err) {
        alert('Failed to load complaints. Please login again.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredComplaints = filter === 'all' 
    ? complaints 
    : complaints.filter(c => c.category === filter);

  if (loading) return <div className="loader">Loading intelligence data...</div>;

  return (
    <div className="admin-container">
      <h2>Army Complaints Dashboard</h2>
      
      <div className="filter-bar">
        <label>Filter by Category: </label>
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="food">Food</option>
          <option value="equipment">Equipment</option>
          <option value="orders">Orders</option>
          <option value="other">Other</option>
        </select>
        <span> Total: {filteredComplaints.length}</span>
      </div>

      <table className="complaints-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {filteredComplaints.map((c) => (
            <tr key={c._id}>
              <td>{new Date(c.createdAt).toLocaleDateString()}</td>
              <td><span className={`badge ${c.category}`}>{c.category}</span></td>
              <td>{c.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminComplaintsPage;
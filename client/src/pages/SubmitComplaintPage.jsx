// client/src/pages/SubmitComplaintPage.jsx
import { useState } from 'react';
import { complaintsApi } from '../api/complaintsApi';

const SubmitComplaintPage = () => {
  const [formData, setFormData] = useState({ category: 'other', message: '' });
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await complaintsApi.submit(formData);
      setStatus({ type: 'success', msg: 'Complaint submitted anonymously.' });
      setFormData({ category: 'other', message: '' }); // Reset form
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed to submit. Please try again.' });
    }
  };

  return (
    <div className="container">
      <h2>Submit Anonymous Complaint</h2>
      <form onSubmit={handleSubmit}>
        <select 
          value={formData.category} 
          onChange={(e) => setFormData({...formData, category: e.target.value})}
        >
          <option value="food">Food</option>
          <option value="equipment">Equipment</option>
          <option value="orders">Orders</option>
          <option value="other">Other</option>
        </select>

        <textarea 
          placeholder="Describe the issue..."
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          minLength={10}
          required
        />

        <button type="submit" className="btn-primary">Send Complaint</button>
      </form>
      
      {status.msg && <p className={`status-${status.type}`}>{status.msg}</p>}
    </div>
  );
};

export default SubmitComplaintPage;
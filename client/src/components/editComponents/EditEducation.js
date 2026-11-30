import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_BASE_URL from "../../apiConfig";
import "./edit.css";


const EditEducation = () => {
  const [education, setEducation] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/education/${id}`);
        setEducation(response.data.education);
      } catch (error) {
        console.error('Error fetching education:', error);
        setMessage('Error fetching education details');
      }
    };

    fetchEducation();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Using your existing update route
      const response = await axios.put(
        `${API_BASE_URL}/education/update/${id}`,
        { education }
      );

      setMessage('Education updated successfully');
      setTimeout(() => {
        navigate('/admin');
      }, 2000);
    } catch (error) {
      console.error('Error updating education:', error);
      setMessage(error.response?.data?.msg || 'Error updating education');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="edit">
      <div className="main-container">
        <div className="same-component">
          <div className="same-form">
            <form onSubmit={handleSubmit}>
              <h3 className="updated">{message}</h3>
              <label htmlFor="education">Education</label>
              <input
                type="text"
                id="education"
                value={education || ''}
                onChange={(e) => setEducation(e.target.value)}
                placeholder="Enter your education"
                required
                disabled={isLoading}
              />
              <div className="btns">
                <button type="submit" disabled={isLoading}>
                  {isLoading ? 'Updating...' : 'Update Item'}
                </button>
                <Link to="/admin">
                  <button type="button" className="cancel-btn" disabled={isLoading}>
                    Cancel
                  </button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditEducation;
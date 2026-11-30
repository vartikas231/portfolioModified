import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../../apiConfig";

const EditSkill = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [skill, setSkill] = useState({ category: "", skills: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkill = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/skills/${id}`);
        const data = response.data;
        setSkill({
          category: data.category,
          skills: Array.isArray(data.skills) ? data.skills.join(', ') : data.skills,
        });
      } catch (error) {
        console.error("Error fetching skill category:", error);
        setError("Failed to fetch skill category details");
      }
    };

    fetchSkill();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSkill((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        category: skill.category,
        skills: skill.skills.split(',').map((s) => s.trim()).filter((s) => s !== ''),
      };

      const response = await axios.put(`${API_BASE_URL}/skills/${id}`, updateData);

      if (response.data) {
        navigate('/admin');
      }
    } catch (error) {
      console.error("Error updating skill category:", error);
      setError("Failed to update skill category");
    }
  };

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="admin-experience-container">
      <div className="admin-experience-form">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="category"
            value={skill.category}
            onChange={handleChange}
            placeholder="Category"
            required
          />
          <input
            type="text"
            name="skills"
            value={skill.skills}
            onChange={handleChange}
            placeholder="Skills (comma-separated)"
            required
          />
          <div className="btns">
            <button type="submit">Update Skill Category</button>
            <Link to="/admin">
              <button type="button" className="cancel-btn">Cancel</button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditSkill;

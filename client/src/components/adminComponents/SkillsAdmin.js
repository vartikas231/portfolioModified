import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import './admin.css';
import API_BASE_URL from "../../apiConfig";

const SkillsAdmin = () => {
  const [skill, setSkill] = useState({ category: "", skills: "" });
  const [skillsData, setSkillsData] = useState([]);
  const [message, setMessage] = useState("");
  const [messageCond, setMessageCond] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/skills`);
        setSkillsData(res.data);
      } catch (error) {
        console.error("Error fetching skills data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const onChangeSkill = (e) => {
    setSkill({ ...skill, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postSkill = {
      category: skill.category,
      skills: skill.skills.split(',').map((s) => s.trim()).filter((s) => s !== ''),
    };

    try {
      const res = await axios.post(`${API_BASE_URL}/skills`, postSkill);
      setSkillsData([...skillsData, res.data]);
      setSkill({ category: "", skills: "" });
      setMessage("Skill category added successfully!");
      setMessageCond(true);
    } catch (err) {
      console.error("Error adding skill category:", err);
      setMessage("Error adding skill category");
      setMessageCond(true);
    } finally {
      setTimeout(() => {
        setMessage("");
        setMessageCond(false);
      }, 2000);
    }
  };

  const deleteSkill = async (id) => {
    try {
      const res = await axios.delete(`${API_BASE_URL}/skills/${id}`);
      setMessage(res.data.msg);
      setMessageCond(true);
      setSkillsData(skillsData.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error deleting skill category:", err);
      setMessage("Error deleting skill category");
      setMessageCond(true);
    } finally {
      setTimeout(() => {
        setMessage("");
        setMessageCond(false);
      }, 2000);
    }
  };

  return (
    <div className="admin-experience-container">
      <div className="admin-experience-form">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="category"
            placeholder="Category (e.g. Backend)"
            onChange={onChangeSkill}
            value={skill.category}
            required
          />
          <input
            type="text"
            name="skills"
            placeholder="Skills (comma-separated)"
            onChange={onChangeSkill}
            value={skill.skills}
            required
          />
          <button type="submit">Add Skill Category</button>
        </form>
      </div>

      <div className="admin-experience-list">
        <div className="experience-info">
          {loading ? (
            <p>Loading skills...</p>
          ) : (
            skillsData.map((item) => (
              <div className="admin-experience-item" key={item._id}>
                <div className="admin-experience-icons">
                  <Link to={`/editSkill/${item._id}`}>
                    <i className="fas fa-edit"></i>
                  </Link>
                  <i className="fas fa-trash" onClick={() => deleteSkill(item._id)}></i>
                </div>
                <div className="admin-single-experience">
                  <h3>{item.category}</h3>
                  <p>{item.skills.join(', ')}</p>
                </div>
              </div>
            ))
          )}
          {messageCond && <h3 className="admin-item-delete-tab">{message}</h3>}
        </div>
      </div>
    </div>
  );
};

export default SkillsAdmin;

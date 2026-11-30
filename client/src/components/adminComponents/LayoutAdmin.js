import React, { useEffect, useState } from "react";
import axios from "axios";
import './admin.css';
import API_BASE_URL from "../../apiConfig";

const SECTION_LABELS = {
  about: "About",
  skills: "Skills",
  education: "Education & Certifications",
  experience: "Experience",
  projects: "Projects",
  contact: "Contact",
};

const DEFAULT_ORDER = ["about", "skills", "education", "experience", "projects", "contact"];

const LayoutAdmin = () => {
  const [order, setOrder] = useState(DEFAULT_ORDER);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchLayout = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/layout`);
        if (Array.isArray(res.data.order) && res.data.order.length > 0) {
          setOrder(res.data.order);
        }
      } catch (error) {
        console.error("Error fetching layout:", error);
      }
    };
    fetchLayout();
  }, []);

  const moveUp = (index) => {
    if (index === 0) return;
    const newOrder = [...order];
    [newOrder[index - 1], newOrder[index]] = [newOrder[index], newOrder[index - 1]];
    setOrder(newOrder);
  };

  const moveDown = (index) => {
    if (index === order.length - 1) return;
    const newOrder = [...order];
    [newOrder[index + 1], newOrder[index]] = [newOrder[index], newOrder[index + 1]];
    setOrder(newOrder);
  };

  const saveOrder = async () => {
    try {
      await axios.put(`${API_BASE_URL}/layout`, { order });
      setMessage("Page order saved!");
    } catch (error) {
      console.error("Error saving layout:", error);
      setMessage("Error saving page order");
    } finally {
      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <div className="layout-admin">
      <ul className="layout-order-list">
        {order.map((key, index) => (
          <li key={key} className="layout-order-item">
            <span>{SECTION_LABELS[key] || key}</span>
            <div className="layout-order-controls">
              <button type="button" onClick={() => moveUp(index)} disabled={index === 0}>
                &uarr;
              </button>
              <button type="button" onClick={() => moveDown(index)} disabled={index === order.length - 1}>
                &darr;
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="layout-save-btn" onClick={saveOrder}>
        Save Order
      </button>
      {message && <p className="layout-message">{message}</p>}
    </div>
  );
};

export default LayoutAdmin;

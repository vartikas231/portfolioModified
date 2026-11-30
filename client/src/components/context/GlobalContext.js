import axios from "axios";
import React, { createContext, useState, useEffect, useCallback } from 'react';
import API_BASE_URL from "../../apiConfig";

export const DataContext = createContext();

// const API_BASE_URL = '${API_BASE_URL}'; // Move this to an environment variable in production

export const DataProvider = ({ children }) => {
  // State Management
  const [isLogin, setIsLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Data States
  const [projects, setProjects] = useState([]);
  const [about, setAbout] = useState([]);
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [layout, setLayout] = useState(null);
  const [theme, setTheme] = useState("dark");

  // Axios instance with default config
  const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 5000, // 5 seconds timeout
  });

  // Check login status
  const checkLogin = useCallback(async () => {
    const token = localStorage.getItem('tokenStore');
    if (!token) {
      setIsLogin(false);
      return;
    }

    try {
      const { data } = await api.get(`/user/verify`, {
        headers: { Authorization: token }
      });
      setIsLogin(data);
      
      if (!data) {
        localStorage.clear();
      }
    } catch (err) {
      console.error('Auth verification failed:', err);
      localStorage.clear();
      setIsLogin(false);
    }
  }, []);

  // Fetch all data
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [aboutRes, educationRes, projectRes, experienceRes, skillsRes, layoutRes] = await Promise.all([
        api.get('/about'),
        api.get('/education'),
        api.get('/project'),
        api.get('/experience'),
        api.get('/skills'),
        api.get('/layout'),
      ]);

      setAbout(aboutRes.data);
      setEducation(educationRes.data);
      setProjects(projectRes.data);
      setExperience(experienceRes.data);
      setSkills(skillsRes.data);
      setLayout(layoutRes.data.order);
      setTheme(layoutRes.data.theme || "dark");
    } catch (err) {
      console.error('Data fetching failed:', err);
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Refresh specific data
  const refreshData = async (dataType) => {
    try {
      switch (dataType) {
        case 'about':
          const { data: aboutData } = await api.get('/about');
          setAbout(aboutData);
          break;
        case 'education':
          const { data: educationData } = await api.get('/education');
          setEducation(educationData);
          break;
        case 'projects':
          const { data: projectsData } = await api.get('/project');
          setProjects(projectsData);
          break;
        case 'experience':
          const { data: experienceData } = await api.get('/experience');
          setExperience(experienceData);
          break;
        case 'skills':
          const { data: skillsData } = await api.get('/skills');
          setSkills(skillsData);
          break;
        case 'layout':
          const { data: layoutData } = await api.get('/layout');
          setLayout(layoutData.order);
          setTheme(layoutData.theme || "dark");
          break;
        default:
          await fetchData();
      }
    } catch (err) {
      console.error(`Failed to refresh ${dataType}:`, err);
      setError(err.response?.data?.message || `Failed to refresh ${dataType}`);
    }
  };

  // Initial data load
  useEffect(() => {
    const initializeApp = async () => {
      await checkLogin();
      await fetchData();
    };

    initializeApp();
  }, [checkLogin, fetchData]);

  // Apply the active theme to the document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Logout function
  const logout = () => {
    localStorage.clear();
    setIsLogin(false);
  };

  const state = {
    about: [about, setAbout],
    education: [education, setEducation],
    experience: [experience, setExperience],
    skills: [skills, setSkills],
    layout: [layout, setLayout],
    theme: [theme, setTheme],
    isLogin: [isLogin, setIsLogin],
    projects: [projects, setProjects],
    isLoading: [isLoading, setIsLoading],
    error: [error, setError],
    refreshData,
    logout,
  };

  if (isLoading) {
    return <div>Loading...</div>; // Consider using a proper loading component
  }

  if (error) {
    return <div>Error: {error}</div>; // Consider using a proper error component
  }

  return (
    <DataContext.Provider value={state}>
      {children}
    </DataContext.Provider>
  );
};

// Custom hook for using the context
export const useData = () => {
  const context = React.useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
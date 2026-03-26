import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaEnvelope, FaPhone, FaGlobe, FaBuilding, FaMapMarkerAlt } from "react-icons/fa";
import "./UserDetail.css";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading">Fetching user info...</div>;
  if (!user) return <div className="error">User not found</div>;

  return (
    <div className="user-detail-card">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h2 className="user-name">{user.name}</h2>

      <div className="user-info">
        <p><FaEnvelope className="icon"/> {user.email}</p>
        <p><FaPhone className="icon"/> {user.phone}</p>
        <p><FaGlobe className="icon"/> {user.website}</p>
      </div>

      <div className="user-company">
        <h3><FaBuilding className="icon"/> Company</h3>
        <p>{user.company.name}</p>
        <p><em>{user.company.catchPhrase}</em></p>
      </div>

      <div className="user-address">
        <h3><FaMapMarkerAlt className="icon"/> Address</h3>
        <p>{user.address.street}, {user.address.suite}</p>
        <p>{user.address.city} - {user.address.zipcode}</p>
      </div>
    </div>
  );
}
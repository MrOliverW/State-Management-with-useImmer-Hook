import { useImmer } from "use-immer"; //  Correct named import
export default function UserProfileWithImmer() {
  const [userProfile, updateUserProfile] = useImmer({
    name: "John Doe",
    email: "john.doe@example.com",
    contactDetails: {
      phone: "555-555-5555",
      address: "555 Drury Lane, Seattle, WA 98101"
    },
    preferences: {
      newsletter: true,
      notifications: false
    }
  });

  const handleUpdateName = (newName) => {
    updateUserProfile((draft) => {
      draft.name = newName;
    });
  };

  const handleUpdateContact = (field, value) => {
    updateUserProfile((draft) => {
      draft.contactDetails[field] = value; 
    });
  };

  const handleToggleNewsletter = () => {
    updateUserProfile((draft) => {
      draft.preferences.newsletter = !draft.preferences.newsletter;
    });
  };

  return (
    <div style={{ 
      maxWidth: "500px", 
      margin: "40px auto", 
      padding: "20px", 
      backgroundColor: "#ffffff", 
      borderRadius: "12px", 
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      fontFamily: "sans-serif",
      color: "#333",
      textAlign: "left"
    }}>
      <h2>User Profile Settings</h2>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" }}>
        <div>
          <label style={{ display: "block", fontWeight: "bold" }}>Name</label>
          <input 
            type="text" 
            value={userProfile.name} 
            onChange={(e) => handleUpdateName(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontWeight: "bold" }}>Phone</label>
          <input 
            type="text" 
            value={userProfile.contactDetails.phone} 
            onChange={(e) => handleUpdateContact("phone", e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontWeight: "bold" }}>Address</label>
          <input 
            type="text" 
            value={userProfile.contactDetails.address} 
            onChange={(e) => handleUpdateContact("address", e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <input 
              type="checkbox" 
              checked={userProfile.preferences.newsletter} 
              onChange={handleToggleNewsletter} 
            />
            Subscribe to marketing newsletter
          </label>
        </div>
      </div>

      <hr style={{ margin: "25px 0" }} />

      <h3>Live State Logger</h3>
      <pre style={{ backgroundColor: "#1e1e1e", color: "#39ff14", padding: "15px", borderRadius: "8px" }}>
        {JSON.stringify(userProfile, null, 2)}
      </pre>
    </div>
  );
}
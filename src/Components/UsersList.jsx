import React, { useEffect, useState } from "react";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUsers = async () => {
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users",);
            if(!response.ok){ throw new Error("Failed to fetch"); }
            const data = await response.json();
            setUsers(data);
            setLoading(false)
        }
        catch(err){
            console.error(err)
            setError(err.message)
        }
    };
    getUsers();
  }, []);

  return (
    <div> 
    {loading && <h2 style={{display:"flex", justifyContent:"center", alignItems:"center"}}> Loading...</h2>}
    {error && <h2 style={{display:"flex", justifyContent:"center", alignItems:"center"}}>{error}</h2>}
        <div style={{width:"100%", display:"grid", gridTemplateColumns:"repeat(2, 1fr)"}}>
            {users.map((user) => (
                <div  key={user.id} className="main-bg" style={{ padding: "30px 0", background: "white", borderRadius: "10px", display: "flex", alignItems: "center", textAlign: "center", justifyContent: "center", width: "100%", margin:"10px ", gap:"20px"}}>
                    <div className="profile-elements" style={{ display: "flex", flexDirection: "column" }}>
                        <h2 className="name" style={{ color: "black", fontWeight: "bold" }}>{user.name}</h2>
                        <p className="email" style={{ color: "#000000", fontSize: "18px" }}>{user.email} </p>
                        <p className="phone" style={{ color: "#000000", fontSize: "18px" }}> {user.phone}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default UsersList;

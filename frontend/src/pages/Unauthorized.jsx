import React from 'react';

function Unauthorized() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px", color: "red" }}>
      <h2>🚫 Access Denied</h2>
      <p>You are not authorized to view this page.</p>
    </div>
  );
}

export default Unauthorized;

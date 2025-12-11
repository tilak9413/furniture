'use client';
import React from 'react';

function AdminPage() {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4">Admin Dashboard</h2>
          <div className="card shadow-sm">
            <div className="card-body">
              <p className="card-text">Welcome to the admin panel. Use the sidebar to navigate.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPage;

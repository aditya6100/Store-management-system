import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div className="border p-4 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold">User Name</h2>
      <p>Email: user@example.com</p>
      <p>Role: User</p>
    </div>
  );
};

export default UserCard;
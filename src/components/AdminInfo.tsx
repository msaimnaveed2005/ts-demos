import React from 'react'
import type { AdminInfoList } from './types';
type AdminInfoProps = {
    admin: AdminInfoList;
}
const AdminInfo: React.FC<AdminInfoProps> = ({ admin }) => {
  return (
    <div>
      <h2>Admin Info</h2>
      <p><strong>ID:</strong> {admin.id}</p>
      <p><strong>Name:</strong> {admin.name}</p>
      <p><strong>Email:</strong> {admin.email}</p>
      <p><strong>Role:</strong> {admin.role}</p>
      <p><strong>Last Login:</strong> {admin.lastLogin}</p>
    </div>
  )
}

export default AdminInfo
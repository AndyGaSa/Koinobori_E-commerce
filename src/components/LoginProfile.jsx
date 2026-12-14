import React from 'react';
import { useDemoAuth } from '../auth/DemoAuth';
import './LoginProfile.scss';

export default function LoginProfile() {
  const { user, isAuthenticated } = useDemoAuth();
  if (!isAuthenticated) return null;
  return <span className="userName">{user.name}</span>;
}

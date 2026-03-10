// User Management

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
  createdAt: Date;
}

function createUser(name: string, email: string, age: number): User {
  return {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    age,
    isActive: true,
    createdAt: new Date()
  };
}

function findUserByEmail(users: User[], email: string): User | null {
  return users.find(user => user.email === email) || null;
}

function updateUser(user: User, updates) {
  return { ...user, ...updates };
}

function filterActiveUsers(users) {
  return users.filter(user => user.isActive);
}

function deactivateUser(user) {
  return { ...user, isActive: false };
}

module.exports = { createUser, findUserByEmail, updateUser, filterActiveUsers, deactivateUser };

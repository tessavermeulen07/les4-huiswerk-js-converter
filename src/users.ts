// User Management

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
  createdAt: Date;
}

export function createUser(name: string, email: string, age: number): User {
  return {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    age,
    isActive: true,
    createdAt: new Date()
  };
}

export function findUserByEmail(users: User[], email: string): User | null {
  return users.find(user => user.email === email) || null;
}

export function updateUser(user: User, updates: Partial<User>): User {
  return { ...user, ...updates };
}

export function filterActiveUsers(users: User[]): User[] {
  return users.filter(user => user.isActive);
}

export function deactivateUser(user: User): User {
  return { ...user, isActive: false };
}


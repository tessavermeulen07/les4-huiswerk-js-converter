import { createUser, findUserByEmail, updateUser, filterActiveUsers, deactivateUser } from '../src/users';

interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
  createdAt: Date;
}

describe('User Management', () => {
  test('createUser returns a valid user with all required properties', () => {
    const user = createUser('Tim', 'tim@novi.nl', 30) as User;
    expect(user.name).toBe('Tim');
    expect(user.email).toBe('tim@novi.nl');
    expect(user.age).toBe(30);
    expect(user.isActive).toBe(true);
    expect(user.id).toBeDefined();
    expect(user.createdAt).toBeInstanceOf(Date);
  });

  test('findUserByEmail finds a user by email address', () => {
    const user1 = createUser('Alice', 'alice@example.com', 25) as User;
    const user2 = createUser('Bob', 'bob@example.com', 28) as User;
    const users: User[] = [user1, user2];

    const found = findUserByEmail(users, 'alice@example.com');
    expect(found).not.toBeNull();
    expect(found?.email).toBe('alice@example.com');
  });

  test('findUserByEmail returns null when user is not found', () => {
    const user = createUser('Charlie', 'charlie@example.com', 35) as User;
    const users: User[] = [user];

    const found = findUserByEmail(users, 'notfound@example.com');
    expect(found).toBeNull();
  });

  test('filterActiveUsers returns only active users', () => {
    const user1 = createUser('Diana', 'diana@example.com', 29) as User;
    const user2 = createUser('Eva', 'eva@example.com', 31) as User;
    const inactiveUser = deactivateUser(user2) as User;
    const users: User[] = [user1, inactiveUser];

    const activeUsers = filterActiveUsers(users);
    expect(activeUsers).toHaveLength(1);
    expect(activeUsers[0].name).toBe('Diana');
  });

  test('updateUser modifies user properties', () => {
    const user = createUser('Frank', 'frank@example.com', 40) as User;
    const updated = updateUser(user, { name: 'Francis', age: 41 }) as User;

    expect(updated.name).toBe('Francis');
    expect(updated.age).toBe(41);
    expect(updated.email).toBe('frank@example.com');
    expect(updated.isActive).toBe(true);
  });
});

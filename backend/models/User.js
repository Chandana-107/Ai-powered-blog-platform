const bcrypt = require('bcryptjs');

const users = [];

async function seedDemoUsers() {
  const demos = [
    { username: 'Admin', email: 'admin@lumina.com', password: 'Admin123!', role: 'admin' },
    { username: 'Publisher', email: 'publisher@lumina.com', password: 'Publisher123!', role: 'publisher' },
    { username: 'Viewer', email: 'viewer@lumina.com', password: 'Viewer123!', role: 'viewer' }
  ];

  for (const demo of demos) {
    if (!users.some(user => user.email === demo.email)) {
      users.push({
        _id: `user-${users.length + 1}`,
        username: demo.username,
        email: demo.email,
        password: await bcrypt.hash(demo.password, 10),
        role: demo.role,
        createdAt: new Date().toISOString()
      });
    }
  }
}

seedDemoUsers();

module.exports = {
  async findOne(query) {
    return users.find(user => Object.entries(query).every(([key, value]) => user[key] === value)) || null;
  },
  async findById(id) {
    return users.find(user => user._id === id) || null;
  },
  async create(data) {
    const user = { _id: `user-${users.length + 1}`, role: 'viewer', ...data, createdAt: new Date().toISOString() };
    users.push(user);
    return user;
  },
  async count() {
    return users.length;
  }
};

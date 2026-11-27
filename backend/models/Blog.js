const blogs = [
  {
    _id: 'welcome-1',
    title: 'Welcome to Lumina Blog',
    content: 'This space is built for thoughtful ideas, practical guides, and stories worth sharing. Create your first post and make it yours.',
    author: 'Lumina Editorial',
    authorId: null,
    likes: 0,
    likedBy: [],
    comments: [],
    createdAt: new Date().toISOString()
  }
];

module.exports = {
  async find() {
    return {
      sort() {
        return Promise.resolve([...blogs].reverse());
      }
    };
  },
  async findById(id) {
    return blogs.find(blog => blog._id === id) || null;
  },
  async create(data) {
    const blog = {
      _id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      likes: 0,
      likedBy: [],
      comments: [],
      ...data,
      createdAt: new Date().toISOString()
    };
    blogs.push(blog);
    return blog;
  },
  async remove(id) {
    const index = blogs.findIndex(blog => blog._id === id);
    if (index === -1) return null;
    return blogs.splice(index, 1)[0];
  }
};

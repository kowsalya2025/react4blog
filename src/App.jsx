import React, { useState, useEffect, useReducer, createContext, useContext } from 'react';

// Simple icon components (no external dependencies)
const Plus = () => <span>+</span>;
const Edit3 = () => <span>✏️</span>;
const Trash2 = () => <span>🗑️</span>;
const Eye = () => <span>👁️</span>;
const Heart = () => <span>❤️</span>;
const MessageCircle = () => <span>💬</span>;
const Calendar = () => <span>📅</span>;
const Search = () => <span>🔍</span>;
const LogOut = () => <span>🚪</span>;
const Menu = () => <span>☰</span>;
const X = () => <span>✖️</span>;

// ============ REDUX-LIKE STATE MANAGEMENT ============
const initialState = {
  user: null,
  blogs: [],
  selectedBlog: null,
  loading: false,
  error: null,
  searchTerm: '',
  filter: 'all'
};

const blogReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_BLOGS':
      return { ...state, blogs: action.payload, loading: false };
    case 'ADD_BLOG':
      return { ...state, blogs: [action.payload, ...state.blogs] };
    case 'UPDATE_BLOG':
      return {
        ...state,
        blogs: state.blogs.map(blog =>
          blog.id === action.payload.id ? action.payload : blog
        )
      };
    case 'DELETE_BLOG':
      return {
        ...state,
        blogs: state.blogs.filter(blog => blog.id !== action.payload)
      };
    case 'SET_SELECTED_BLOG':
      return { ...state, selectedBlog: action.payload };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    default:
      return state;
  }
};

// ============ CONTEXT FOR GLOBAL STATE ============
const BlogContext = createContext();

const BlogProvider = ({ children }) => {
  const [state, dispatch] = useReducer(blogReducer, initialState);
  return (
    <BlogContext.Provider value={{ state, dispatch }}>
      {children}
    </BlogContext.Provider>
  );
};

// ============ CUSTOM HOOKS ============
const useBlogContext = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlogContext must be used within BlogProvider');
  }
  return context;
};

// Custom hook for API calls (simulating Axios)
const useApi = () => {
  const { dispatch } = useBlogContext();

  const api = {
    // Simulate authentication
    login: async (credentials) => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (credentials.username === 'demo' && credentials.password === 'demo') {
          const user = { id: 1, username: 'demo', name: 'Demo User' };
          dispatch({ type: 'SET_USER', payload: user });
          return user;
        } else {
          throw new Error('Invalid credentials');
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    logout: () => {
      dispatch({ type: 'SET_USER', payload: null });
      dispatch({ type: 'SET_BLOGS', payload: [] });
    },

    // CRUD Operations for blogs
    fetchBlogs: async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        const mockBlogs = [
          {
            id: 1,
            title: 'Getting Started with React',
            content: 'React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we\'ll explore the fundamentals of React development, including components, state management, and modern patterns.',
            excerpt: 'Learn the fundamentals of React development...',
            author: 'Demo User',
            createdAt: '2024-01-15',
            tags: ['React', 'JavaScript', 'Frontend'],
            likes: 24,
            comments: 8
          },
          {
            id: 2,
            title: 'Advanced State Management',
            content: 'State management is crucial for complex React applications. This article covers various approaches including Context API, Redux, and custom hooks for managing application state effectively.',
            excerpt: 'Master state management in React applications...',
            author: 'Demo User',
            createdAt: '2024-01-20',
            tags: ['React', 'State Management', 'Redux'],
            likes: 18,
            comments: 5
          },
          {
            id: 3,
            title: 'Building Modern UIs',
            content: 'Creating beautiful and responsive user interfaces is an art. This post explores modern design principles, CSS-in-JS solutions, and best practices for creating engaging web experiences.',
            excerpt: 'Design principles for modern web interfaces...',
            author: 'Demo User',
            createdAt: '2024-01-25',
            tags: ['UI/UX', 'CSS', 'Design'],
            likes: 32,
            comments: 12
          }
        ];
        dispatch({ type: 'SET_BLOGS', payload: mockBlogs });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
      }
    },

    createBlog: async (blogData) => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const newBlog = {
          id: Date.now(),
          ...blogData,
          author: 'Demo User',
          createdAt: new Date().toISOString().split('T')[0],
          likes: 0,
          comments: 0
        };
        dispatch({ type: 'ADD_BLOG', payload: newBlog });
        return newBlog;
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    updateBlog: async (id, blogData) => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const updatedBlog = { id, ...blogData };
        dispatch({ type: 'UPDATE_BLOG', payload: updatedBlog });
        return updatedBlog;
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    deleteBlog: async (id) => {
      dispatch({ type: 'SET_LOADING', payload: true });
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        dispatch({ type: 'DELETE_BLOG', payload: id });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message });
        throw error;
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    }
  };

  return api;
};

// Custom hook for form handling
const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (touched[name] && validate) {
      const fieldErrors = validate({ ...values, [name]: value });
      setErrors(prev => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    if (validate) {
      const fieldErrors = validate(values);
      setErrors(prev => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    const formErrors = validate ? validate(values) : {};
    setErrors(formErrors);
    setTouched(Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {}));

    if (Object.keys(formErrors).length === 0) {
      onSubmit(values);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset
  };
};

// ============ AUTHENTICATION HOC ============
const withAuth = (Component) => {
  return (props) => {
    const { state } = useBlogContext();
    
    if (!state.user) {
      return <LoginForm />;
    }
    
    return <Component {...props} />;
  };
};

// ============ ROUTER SIMULATION ============
const useRouter = () => {
  const [currentRoute, setCurrentRoute] = useState('home');
  const [params, setParams] = useState({});

  const navigate = (route, routeParams = {}) => {
    setCurrentRoute(route);
    setParams(routeParams);
  };

  return { currentRoute, params, navigate };
};

// ============ COMPONENTS ============

// Login Form Component
const LoginForm = () => {
  const api = useApi();
  const { state } = useBlogContext();

  const validate = (values) => {
    const errors = {};
    if (!values.username) errors.username = 'Username is required';
    if (!values.password) errors.password = 'Password is required';
    return errors;
  };

  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm(
    { username: '', password: '' },
    validate
  );

  const onSubmit = async (formValues) => {
    try {
      await api.login(formValues);
    } catch (error) {
      // Error handled by API hook
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">BlogSpace</h1>
          <p className="text-gray-600">Sign in to continue</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.username ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter username (demo)"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter password (demo)"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={state.loading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {state.loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {state.error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{state.error}</p>
          </div>
        )}

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Demo credentials:</strong><br />
            Username: demo<br />
            Password: demo
          </p>
        </div>
      </div>
    </div>
  );
};

// Header Component
const Header = () => {
  const { state } = useBlogContext();
  const api = useApi();
  const { navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-600">BlogSpace</h1>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {state.user?.name}</span>
            <button
              onClick={() => api.logout()}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 transition-colors"
            >
              <LogOut />
              <span>Logout</span>
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Welcome, {state.user?.name}</span>
              <button
                onClick={() => api.logout()}
                className="flex items-center space-x-2 px-4 py-2 text-red-600"
              >
                <LogOut />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// Blog Form Component
const BlogForm = ({ blog, onSave, onCancel }) => {
  const validate = (values) => {
    const errors = {};
    if (!values.title) errors.title = 'Title is required';
    if (!values.content) errors.content = 'Content is required';
    if (!values.excerpt) errors.excerpt = 'Excerpt is required';
    return errors;
  };

  const { values, errors, handleChange, handleBlur, handleSubmit, reset } = useForm(
    {
      title: blog?.title || '',
      content: blog?.content || '',
      excerpt: blog?.excerpt || '',
      tags: blog?.tags?.join(', ') || ''
    },
    validate
  );

  const onSubmitForm = (formValues) => {
    const blogData = {
      ...formValues,
      tags: formValues.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    };
    onSave(blogData);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="text-xl font-semibold mb-6">
        {blog ? 'Edit Blog Post' : 'Create New Blog Post'}
      </h3>

      <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter blog title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Excerpt
          </label>
          <input
            type="text"
            name="excerpt"
            value={values.excerpt}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.excerpt ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Brief description of your blog post"
          />
          {errors.excerpt && (
            <p className="text-red-500 text-sm mt-1">{errors.excerpt}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags
          </label>
          <input
            type="text"
            name="tags"
            value={values.tags}
            onChange={handleChange}
            onBlur={handleBlur}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter tags separated by commas"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            name="content"
            value={values.content}
            onChange={handleChange}
            onBlur={handleBlur}
            rows={12}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.content ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Write your blog content here..."
          />
          {errors.content && (
            <p className="text-red-500 text-sm mt-1">{errors.content}</p>
          )}
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {blog ? 'Update Post' : 'Create Post'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

// Blog Card Component
const BlogCard = ({ blog, onEdit, onDelete, onView }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-gray-800 line-clamp-2">
            {blog.title}
          </h3>
          <div className="flex space-x-2">
            <button
              onClick={() => onView(blog)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
              title="View"
            >
              <Eye />
            </button>
            <button
              onClick={() => onEdit(blog)}
              className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
              title="Edit"
            >
              <Edit3 />
            </button>
            <button
              onClick={() => onDelete(blog.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              title="Delete"
            >
              <Trash2 />
            </button>
          </div>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Calendar />
              <span>{blog.createdAt}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Heart />
              <span>{blog.likes}</span>
            </span>
            <span className="flex items-center space-x-1">
              <MessageCircle />
              <span>{blog.comments}</span>
            </span>
          </div>
          <span className="text-gray-700">by {blog.author}</span>
        </div>
      </div>
    </div>
  );
};

// Blog Detail View
const BlogDetailView = ({ blog, onClose }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{blog.title}</h1>
            <div className="flex items-center text-gray-600 space-x-4">
              <span>by {blog.author}</span>
              <span>{blog.createdAt}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700"
          >
            <X />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {blog.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="prose max-w-none mb-8">
          <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
            {blog.content}
          </p>
        </div>

        <div className="flex items-center justify-between pt-6 border-t">
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-red-500 hover:text-red-600">
              <Heart />
              <span>{blog.likes} likes</span>
            </button>
            <button className="flex items-center space-x-2 text-blue-500 hover:text-blue-600">
              <MessageCircle />
              <span>{blog.comments} comments</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Search and Filter Component
const SearchAndFilter = () => {
  const { state, dispatch } = useBlogContext();

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search blogs..."
            value={state.searchTerm}
            onChange={(e) => dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <select
          value={state.filter}
          onChange={(e) => dispatch({ type: 'SET_FILTER', payload: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="all">All Posts</option>
          <option value="recent">Recent</option>
          <option value="popular">Popular</option>
        </select>
      </div>
    </div>
  );
};

// Main Dashboard Component
const Dashboard = withAuth(() => {
  const { state, dispatch } = useBlogContext();
  const api = useApi();
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [viewingBlog, setViewingBlog] = useState(null);

  useEffect(() => {
    api.fetchBlogs();
  }, []);

  const handleCreateBlog = async (blogData) => {
    try {
      await api.createBlog(blogData);
      setShowForm(false);
    } catch (error) {
      // Error handled by API hook
    }
  };

  const handleUpdateBlog = async (blogData) => {
    try {
      await api.updateBlog(editingBlog.id, blogData);
      setEditingBlog(null);
      setShowForm(false);
    } catch (error) {
      // Error handled by API hook
    }
  };

  const handleDeleteBlog = async (blogId) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        await api.deleteBlog(blogId);
      } catch (error) {
        // Error handled by API hook
      }
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setShowForm(true);
  };

  const handleViewBlog = (blog) => {
    setViewingBlog(blog);
  };

  const filteredBlogs = state.blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                         blog.content.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
                         blog.tags.some(tag => tag.toLowerCase().includes(state.searchTerm.toLowerCase()));
    
    if (state.filter === 'recent') {
      return matchesSearch && new Date(blog.createdAt) > new Date('2024-01-20');
    }
    if (state.filter === 'popular') {
      return matchesSearch && blog.likes > 20;
    }
    
    return matchesSearch;
  });

  if (viewingBlog) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <BlogDetailView 
            blog={viewingBlog} 
            onClose={() => setViewingBlog(null)} 
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            {showForm ? (editingBlog ? 'Edit Blog Post' : 'Create New Post') : 'My Blog Posts'}
          </h2>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <Plus size={20} />
              <span>New Post</span>
            </button>
          )}
        </div>

        {showForm ? (
          <BlogForm
            blog={editingBlog}
            onSave={editingBlog ? handleUpdateBlog : handleCreateBlog}
            onCancel={() => {
              setShowForm(false);
              setEditingBlog(null);
            }}
          />
        ) : (
          <>
            <SearchAndFilter />
            
            {state.loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : state.error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-600">{state.error}</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredBlogs.length > 0 ? (
                  filteredBlogs.map((blog) => (
                    <BlogCard
                      key={blog.id}
                      blog={blog}
                      onEdit={handleEditBlog}
                      onDelete={handleDeleteBlog}
                      onView={handleViewBlog}
                    />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-gray-500 text-lg">
                      {state.searchTerm ? 'No blogs match your search.' : 'No blog posts yet. Create your first post!'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
});

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Blog platform error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Something went wrong</h2>
            <p className="text-gray-600 mb-4">Please refresh the page and try again.</p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Main App Component
const App = () => {
  return (
    <ErrorBoundary>
      <BlogProvider>
        <Dashboard />
      </BlogProvider>
    </ErrorBoundary>
  );
};

export default App;




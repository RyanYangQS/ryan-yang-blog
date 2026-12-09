import { supabase, isSupabaseAvailable } from './supabase.js';

// 用户认证服务 - 使用 Supabase Auth
export const authService = {
  // 获取当前用户
  async getCurrentUser() {
    if (!isSupabaseAvailable()) {
      const user = localStorage.getItem('currentUser');
      return user ? JSON.parse(user) : null;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        return {
          id: user.id,
          email: user.email,
          name: user.user_metadata?.username || user.email,
          nickname: user.user_metadata?.username || user.email,
          avatar: user.user_metadata?.avatar_url || null
        };
      }
      return null;
    } catch (error) {
      console.error('Error getting current user:', error);
      const user = localStorage.getItem('currentUser');
      return user ? JSON.parse(user) : null;
    }
  },

  // 注册用户
  async signUp(email, password, userData = {}) {
    if (!isSupabaseAvailable()) {
      // Fallback: 使用 localStorage 模拟
      await new Promise(resolve => setTimeout(resolve, 500));
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const existingUser = existingUsers.find(user => user.email === email);
      if (existingUser) {
        throw new Error('该邮箱已被注册');
      }
      const newUser = {
        id: crypto.randomUUID(),
        email,
        name: userData.username || email,
        createdAt: new Date().toISOString()
      };
      existingUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));
      return {
        user: newUser,
        session: { access_token: 'mock-token' }
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: userData.username || email
        }
      }
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // 登录用户
  async signIn(email, password) {
    if (!isSupabaseAvailable()) {
      // Fallback: 使用 localStorage 模拟
      await new Promise(resolve => setTimeout(resolve, 500));
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => u.email === email);
      if (!user) {
        throw new Error('用户不存在，请先注册');
      }
      if (password.length < 6) {
        throw new Error('密码长度至少6位');
      }
      return {
        user,
        session: { access_token: 'mock-token' }
      };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // 登出用户
  async signOut() {
    if (isSupabaseAvailable()) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('currentUser');
    window.dispatchEvent(new Event('storage'));
  },

  // 修改密码
  async updatePassword(newPassword) {
    if (!isSupabaseAvailable()) {
      throw new Error('Supabase not available');
    }

    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) {
      throw new Error(error.message);
    }
  },

  // 监听认证状态变化
  onAuthStateChange(callback) {
    if (isSupabaseAvailable()) {
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        if (session?.user) {
          const userData = {
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.username || session.user.email,
            nickname: session.user.user_metadata?.username || session.user.email,
            avatar: session.user.user_metadata?.avatar_url || null
          };
          localStorage.setItem('currentUser', JSON.stringify(userData));
          callback('SIGNED_IN', userData);
        } else {
          localStorage.removeItem('currentUser');
          callback('SIGNED_OUT', null);
        }
      });
      return () => data.subscription.unsubscribe();
    }

    // Fallback: 监听 localStorage 变化
    const handleStorageChange = () => {
      const user = localStorage.getItem('currentUser');
      callback(user ? 'SIGNED_IN' : 'SIGNED_OUT', user ? JSON.parse(user) : null);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }
};

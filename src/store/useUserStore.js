import { create } from 'zustand';

const useUserStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,

  // 初始化：从 localStorage 恢复用户状态
  init: () => {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      try {
        const userData = JSON.parse(stored);
        set({ user: userData, isAuthenticated: true });
      } catch {
        localStorage.removeItem('currentUser');
      }
    }
  },

  // 登录成功后设置用户
  setUser: (user) => {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      window.dispatchEvent(new Event('storage'));
    }
    set({ user, isAuthenticated: !!user });
  },

  // 登出
  logout: () => {
    localStorage.removeItem('currentUser');
    window.dispatchEvent(new Event('storage'));
    set({ user: null, isAuthenticated: false });
  },

  // 更新用户信息
  updateUser: (updates) => {
    const currentUser = get().user;
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    window.dispatchEvent(new Event('storage'));
    set({ user: updatedUser });
  }
}));

export default useUserStore;

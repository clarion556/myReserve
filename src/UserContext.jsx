import { createContext, useState } from "react";

export const UserContext = createContext();

export default function UserProvider({ children }) {
  // user 객체 구조: 로그인 여부 + 사용자 이름
  const [user, setUser] = useState({ isLoggedIn: false, name: null });

  // 로그인 시 name을 저장
  const login = (name) => setUser({ isLoggedIn: true, name });

  // 로그아웃 시 초기화
  const logout = () => setUser({ isLoggedIn: false, name: null });

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
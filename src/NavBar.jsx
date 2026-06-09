import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./UserContext";

export default function NavBar() {
    // useContext : 전역 상태(UserContext)에서 로그인 정보를 가져옴
  const { user, logout } = useContext(UserContext);

  return (
    <nav style={{ margin: 10 }}>
      <Link to="/" style={{ marginRight: "10px" }}>홈</Link>
      <Link to="/seats" style={{ marginRight: "10px" }}>좌석 목록</Link>
      <Link to="/login" style={{ marginRight: "10px" }}>로그인</Link>
      {user && (
        <>
          <span style={{ marginLeft: "10px" }}>환영합니다, {user.name}님</span>
          <button onClick={logout} style={{ marginLeft: "10px" }}>로그아웃</button>
        </>
      )}
    </nav>
  );
}
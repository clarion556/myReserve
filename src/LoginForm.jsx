import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";

export default function LoginForm() {
    // useState 입력값과 로그인 결과 상태 관리
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [result, setResult] = useState(null);

    const { login } = useContext(UserContext); // Context에서 login 함수 가져오기
    const navigate = useNavigate(); // 페이지 이동용

    const handleLogin = () => {
        axios.post('http://localhost:3001/login', {
            id: id,
            password: password,
        })
            .then((response) => {
                console.log(response);
                setResult(response.data.message); // 서버에서 반환한 메시지 표시

                // 로그인 성공 시 Context 업데이트 + 페이지 이동
                if (response.data.success) {
                    login(id); // UserContext에 로그인 정보 저장
                    navigate("/seats"); // 로그인 성공 후 좌석 목록으로 이동
                }
            })
            .catch((error) => {
                if (error.response) {
                    console.log(error.response);
                    setResult(error.response.data.message); // 에러 메시지 표시
                } else {
                    setResult("서버 연결 오류");
                }
            });
    };

    return (
        <div style={{ margin: 10 }}>
            <h2>로그인</h2>
            <input
                type="text"
                placeholder="아이디"
                value={id}
                onChange={(e) => setId(e.target.value)}
            />
            <br />
            <input
                type="password"
                placeholder="비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br />
            <button onClick={handleLogin}>로그인</button>
            {result && <p>{result}</p>}
        </div>
    );
}
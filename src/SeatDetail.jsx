import { useParams } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { UserContext } from "./UserContext"; // 로그인 상태 관리 Context

export default function SeatDetail() {
  const { id } = useParams(); // seatNumber (예: "B3")
  const { user } = useContext(UserContext); // 로그인 여부 가져오기

  const [seats, setSeats] = useState(() => {
    const saved = localStorage.getItem("library-seats");
    return saved ? JSON.parse(saved) : [];
  });

  const seatIndex = seats.findIndex((s) => s.seatNumber === id);
  const seat = seats[seatIndex];

  const [timeLeft, setTimeLeft] = useState(0);

  // 예약 상태가 바뀔 때 타이머 시작
  useEffect(() => {
    if (seat && seat.isReserved) {
      const interval = setInterval(() => {
        const now = Date.now();
        const remaining = Math.max(0, Math.floor((seat.reservedUntil - now) / 1000));
        setTimeLeft(remaining);

        if (remaining <= 0) {
          // 시간이 다 되면 자동 취소
          const newSeats = [...seats];
          newSeats[seatIndex] = { ...seat, isReserved: false, reservedUntil: null };
          setSeats(newSeats);
          localStorage.setItem("library-seats", JSON.stringify(newSeats));
          clearInterval(interval);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [seat]);

  const reserveSeat = () => {
    // 로그인 여부 체크
    if (!user.isLoggedIn) {
      alert("로그인 후 예약 가능합니다.");
      return;
    }

    const newSeats = [...seats];
    newSeats[seatIndex] = {
      ...seat,
      isReserved: true,
      reservedUntil: Date.now() + 60000, // 60초 후 자동 취소
    };
    setSeats(newSeats);
    localStorage.setItem("library-seats", JSON.stringify(newSeats));
  };

  const cancelSeat = () => {
    const newSeats = [...seats];
    newSeats[seatIndex] = { ...seat, isReserved: false, reservedUntil: null };
    setSeats(newSeats);
    localStorage.setItem("library-seats", JSON.stringify(newSeats));
    setTimeLeft(0);
  };

  if (!seat) return <p>좌석을 찾을 수 없습니다.</p>;

  return (
    <div style={{ margin: 10 }}>
      <h2>좌석 예약 - {seat.seatNumber}</h2>
      {seat.isReserved ? (
        <div>
          <p>예약 중... 남은 시간: {timeLeft}초</p>
          <button onClick={cancelSeat}>예약 취소</button>
        </div>
      ) : (
        <div>
          <button onClick={reserveSeat}>예약하기</button>
        </div>
      )}
    </div>
  );
}
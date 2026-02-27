import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ initialMinutes = 3, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete?.();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  if (timeLeft <= 0) {
    return <span className="text-red-400">OTP expired</span>;
  }

  return (
    <span className="text-white/60">
      Expires in: {minutes}:{seconds.toString().padStart(2, '0')}
    </span>
  );
};

export default CountdownTimer;
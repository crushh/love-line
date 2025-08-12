"use client"
import { useState } from "react";

export default function Home() {
  const loveLines = [
    "你知道今天是什么日子吗？是我爱你的日子",
    "你是我见过最温柔的风",
    "我的眼里只有你，因为有你我看不到别人。",
    "你笑一下，我就有了幸福的理由。",
    "你是年少的欢喜，也是余生的归宿。"
  ]
  const [line, setLine] = useState(loveLines[0]);
  const getLoveLine = () => {
    const randomIndex = Math.floor(Math.random() * loveLines.length);
    setLine(loveLines[randomIndex]);
  }
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      fontFamily: "sans-serif"
    }}>
      <h1 style={{
        fontSize: "2rem",
        fontWeight: "bold",
        marginBottom: "2rem"
      }}>{line}</h1>
      <div style={{
        fontSize: "1rem",
        color: "#666"
      }}>
        <button onClick={getLoveLine} style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}>换一个❤️</button>
      </div>
    </div>
  );
}

"use client"
import { useCallback, useState } from "react";

export default function Home() {
  const loveLines = [
    "你知道今天是什么日子吗？是我爱你的日子",
    "你是我见过最温柔的风",
    "我的眼里只有你，因为有你我看不到别人。",
    "你笑一下，我就有了幸福的理由。",
    "你是年少的欢喜，也是余生的归宿。"
  ]
  const [line, setLine] = useState(loveLines[0]);
  const [loading, setLoading] = useState(false);
  const getLoveLine = () => {
    const randomIndex = Math.floor(Math.random() * loveLines.length);
    setLine(loveLines[randomIndex]);
  }
  const getRandomLine = useCallback(async () => {// 为什么要使用useCallback，直接使用async不行吗
    setLoading(true);
    const res = await fetch("/api/lines");
    const data = await res.json();// res是什么东西，为什么直接打印是一个promise，还需要等待执行后再使用json方法
    console.log(data.line);
    console.log(data);
    setLine(data.line);
    setLoading(false);
  },[])
  const copyLine = async () => {
    try {
      await navigator.clipboard.writeText(line);
      console.log(line);
      alert("复制成功");
    } catch (error) {
      console.log(error);
      alert("复制失败");
    }
   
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
       <button onClick={getRandomLine} disabled={loading} style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}>{loading ? "加载中..." : "换一个💬"}</button>
      </div>
      <button onClick={copyLine} style={{
        marginTop: "20px",
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer"
      }}>复制💬</button>
    </div>
  );
}

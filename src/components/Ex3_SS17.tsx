import React, {useState} from 'react'

export default function Ex3_SS17() {
    const [title, setTitle] = useState("Tiêu đề văn bản")
    const [color, setColor] = useState("black");
  return (
    <div>
      <p style={{color: color}}>{title}</p>
      <button onClick={() => {
        setColor(color === "black" ? "red" : "black");
      }}>Thay đổi màu</button>
    </div>
  )
}

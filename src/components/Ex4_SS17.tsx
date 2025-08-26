import React, {useState} from 'react'

export default function Ex4_SS17() {
    const [text, setText] = useState("Tiêu đề văn bản");
    const [status, setStatus] = useState("hidden");
  return (
    <div>
      <button onClick={() => {
        setStatus(status === "hidden" ? "visible" : "hidden");
      }}>{status === "hidden" ? "Hiện" : "Ẩn"}</button>
        <p style={{visibility: status}}>{text}</p>
    </div>
  )
}

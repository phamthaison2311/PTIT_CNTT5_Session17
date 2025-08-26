import React, { useState } from "react";

export default function Ex5_SS17() {
  const [text, setText] = useState("");

  return (
    <form>
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>{text}</p>
    </form>
  );
}

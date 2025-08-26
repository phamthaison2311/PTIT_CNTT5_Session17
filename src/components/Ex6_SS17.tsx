import React, { useState } from "react";

export default function Ex6_SS17() {
  const [text, setText] = useState("");
  const [length, setLength] = useState(0);
  return (
    <>
      <input
        type="text"
        value={text}
        onChange={(e) => {
            setText(e.target.value);
            setLength(e.target.value.length);
        }}
      />
      <p>Số ký tự: {length}</p>
    </>
  );
}

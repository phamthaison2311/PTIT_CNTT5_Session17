import React, { useState } from "react";

export default function Ex1_SS17() {
  const [name, setName] = useState("Nguyễn Văn A");
  return (
    <>
      <h2>Ex1_ss17</h2>
      <p>Name: {name}</p>
    </>
  );
}

import React, { useState } from "react";

export default function Ex2_SS17() {
  const [id, setId] = useState(1);
  const [name, setName] = useState("Coca Cola");
  const [price, setPrice] = useState(100);
  const [quantity, setQuantity] = useState(10);
  return (
    <>
      <h2>Thông tin sản phẩm</h2>
      <p>Mã sản phẩm: {id}</p>
      <p>Tên sản phẩm: {name}</p>
      <p>Giá sản phẩm: {price}</p>
      <p>Số lượng: {quantity}</p>
    </>
  );
}

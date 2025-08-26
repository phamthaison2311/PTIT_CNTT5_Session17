import React, {useState} from 'react'

export default function Ex7_SS17() {
    const [select, setSelect] = useState("");
  return (
    <>
        <h3>Thành phố: {select}</h3>
      <select onChange={(e) => setSelect(e.target.value)}>
        <option value="">--Chọn thành phố--</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hà Nam">Hà Nam</option>
        <option value="Ninh Bình">Ninh Bình</option>
        <option value="Thanh Hóa">Thanh Hóa</option>
        <option value="Nghệ An">Nghệ An</option>
      </select>
    </>
  )
}

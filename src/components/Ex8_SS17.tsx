import React, { useState } from "react";

export default function ExMultiCheckbox() {
  const [hobbies, setHobbies] = useState<string[]>([]);

  const handleChange = (value: string) => {
    if (hobbies.includes(value)) {
      setHobbies(hobbies.filter((hobby) => hobby !== value));
    } else {
      setHobbies([...hobbies, value]);
    }
  };

  return (
    <div>
      <h3>Chọn sở thích: {hobbies.join(", ")}</h3>
      <label>
        <input
          type="checkbox"
          checked={hobbies.includes("Bóng đá")}
          onChange={() => handleChange("Bóng đá")}
        />
        Bóng đá
      </label>
      <br />
      <label>
        <input
          type="checkbox"
          checked={hobbies.includes("Âm nhạc")}
          onChange={() => handleChange("Âm nhạc")}
        />
        Âm nhạc
      </label>
      <br />
      <label>
        <input
          type="checkbox"
          checked={hobbies.includes("Du lịch")}
          onChange={() => handleChange("Du lịch")}
        />
        Du lịch
      </label>
      <br />
      <label>
        <input
          type="checkbox"
          checked={hobbies.includes("Code")}
          onChange={() => handleChange("Code")}
        />
        Code
      </label>
    </div>
  );
}

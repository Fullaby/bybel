"use client"
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  let [name, setName] = useState("bybel");
 function buttonChange(){
  console.log("test")
  setName("changed")
 }
  return (
    <div className="test">
      test123 {name}
      <button onClick={buttonChange}>Change</button>
    </div>
  );
}

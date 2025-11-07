"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Menu = () => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Image
        src="/menu.png"
        alt=""
        width={28}
        height={28}
        className="cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      />
      {open && (
        <div className="absolute bg-black text-white left-0 top-20 w-full h-[calc(100vh-80px)] flex flex-col items-center justify-center gap-8 text-xl z-10">
          <Link href="/">RENT</Link>
          <Link href="/">LEND</Link>
          <Link href="/">PRELOVED</Link>
          <Link href="/">DONATE</Link>
          <Link href="/">ABOUT</Link>
          <Link href="/">LOGOUT</Link>
          <Link href="/">CART(1)</Link>
        </div>
      )}
    </div>
  );
};
export default Menu;

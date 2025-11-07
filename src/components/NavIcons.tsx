"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Search,
  User,
  Bell,
  ShoppingCart,
  CircleUserRound,
} from "lucide-react";
import CartModal from "./CartModal";

const NavIcons = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const router = useRouter();
  // TEMPORARY
  const isLoggedIn = true;
  const cartItemsCount = 2; // This would come from your cart state
  const notifCount = 3;

  const handleProfile = () => {
    if (!isLoggedIn) {
      router.push("/login");
    }
    setProfileOpen((prev) => !prev);
  };

  const handleSearch = () => {
    router.push("/search");
  };

  return (
    <div className="flex items-center gap-4 xl:gap-6 relative">
      {/* Search Icon */}
      <button onClick={handleSearch} className="cursor-pointer">
        <Search size={22} />
      </button>

      {/* Profile */}
      <button onClick={handleProfile} className="cursor-pointer">
        <CircleUserRound size={22} />
      </button>
      {profileOpen && (
        <div className="absolute p-4 rounded-md top-12 left-0 text-sm shadow-[0_3px_10px_rgb(0,0,0,0.2)] z-20 bg-white">
          <Link href="/">Profile</Link>
          <div className="mt-2 cursor-pointer">Logout</div>
        </div>
      )}

      {/* Notification */}
      <div className="relative">
        <button className="cursor-pointer">
          <Bell size={22} />
        </button>
        {notifCount > 0 && (
          <div className="absolute -top-2 -right-2 h-4 w-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
            {notifCount}
          </div>
        )}
      </div>

      {/* Cart with Item Count */}
      <div className="relative">
        <button
          className="cursor-pointer"
          onClick={() => setCartOpen((prev) => !prev)}
        >
          <ShoppingCart size={22} />
        </button>
        {cartItemsCount > 0 && (
          <div className="absolute -top-2 -right-2 h-4 w-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">
            {cartItemsCount}
          </div>
        )}
      </div>

      {cartOpen && <CartModal />}
    </div>
  );
};

export default NavIcons;

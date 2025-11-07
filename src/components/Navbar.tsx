"use client";

import Link from "next/link";
import Menu from "./Menu";
import NavIcons from "./NavIcons";
import { useState, useRef } from "react";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const dropdownContent = {
    RENT: {
      WORKWEAR: [
        "Power Suits",
        "Office Dresses",
        "Blazers & Jackets",
        "Work Appropriate",
        "Professional Separates",
      ],
      "EVENING & EVENTS": [
        "Cocktail Dresses",
        "Gala Gowns",
        "Wedding Guest",
        "Date Night",
        "Party Looks",
      ],
      "EVERYDAY ESSENTIALS": [
        "Denim Rotation",
        "Casual Dresses",
        "Weekend Wear",
        "Loungewear",
        "Basic Tops",
      ],
      "SEASONAL ROTATION": [
        "Summer Linens",
        "Winter Knits",
        "Spring Florals",
        "Holiday Season",
        "Transitional Pieces",
      ],
    },
    LEND: {
      "HOW IT WORKS": [
        "List Your Items",
        "Pricing Guide",
        "Shipping & Returns",
        "Earnings Calculator",
      ],
      CATEGORIES: [
        "Designer Pieces",
        "Special Occasion",
        "Vintage & Unique",
        "Everyday Rotation",
      ],
      SUPPORT: [
        "Lending Guidelines",
        "Quality Standards",
        "Insurance Options",
        "FAQ",
      ],
    },
    PRELOVED: {
      "SHOP BY": [
        "Recently Added",
        "Designer Finds",
        "Budget Friendly",
        "Sustainable Brands",
      ],
      CONDITION: ["Like New", "Gently Used", "Vintage", "With Tags"],
      "PRICE RANGE": ["Under $50", "$50 - $100", "$100 - $200", "$200+"],
    },
    DONATE: {
      PROGRAMS: [
        "Student Starter Kits",
        "Back to Work Program",
        "Community Support",
        "Shelter Donations",
      ],
      "HOW TO HELP": [
        "Donate Clothes",
        "Volunteer",
        "Partnerships",
        "Fundraise",
      ],
    },
    ABOUT: {
      "OUR STORY": [
        "Mission & Values",
        "Sustainability",
        "Impact Report",
        "Team",
      ],
      SUPPORT: ["How It Works", "FAQ", "Contact", "Shipping & Returns"],
    },
  };

  const handleMouseEnter = (category: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(category);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150); // Small delay to allow moving to dropdown
  };

  return (
    <div className="h-20 px-4 md:px-6 lg:px-12 xl:px-24 2xl:px-48 relative bg-light-primary">
      {/* MOBILE */}
      <div className="h-full flex items-center justify-between md:hidden">
        <Link href="/">
          <div className="text-2xl tracking-wide">ReVibe</div>
        </Link>
        <Menu />
      </div>

      {/* BIGGER SCREENS */}
      <div className="hidden md:flex items-center justify-between gap-6 h-full">
        <div className="flex-1 flex justify-start">
          <Link href="/">
            <div className="text-3xl tracking-wide cursor-pointer">ReVibe</div>
          </Link>
        </div>

        {/* CENTER NAV LINKS */}
        <div className="flex-1 flex items-center justify-center gap-8">
          <div className="hidden md:flex gap-8 text-l">
            {Object.keys(dropdownContent).map((category) => (
              <div key={category} className="relative h-full flex items-center">
                <button
                  className="hover:text-gray-600 transition-colors py-2"
                  onMouseEnter={() => handleMouseEnter(category)}
                  onMouseLeave={handleMouseLeave}
                >
                  {category}
                </button>

                {/* FULL WIDTH MEGA DROPDOWN */}
                {activeDropdown === category && (
                  <div
                    className="fixed left-0 right-0 top-20 bg-light-background shadow-2xl border-t border-gray-200 z-50 text-center"
                    onMouseEnter={() => handleMouseEnter(category)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="max-w-screen-2xl mx-auto px-8 py-10">
                      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8  ">
                        {Object.entries(
                          dropdownContent[
                            category as keyof typeof dropdownContent
                          ]
                        ).map(([section, items]) => (
                          <div key={section}>
                            <h3 className="font-semibold text-gray-900 mb-4 text-lg">
                              {section}
                            </h3>
                            <div className="space-y-3 ">
                              {items.map((item) => (
                                <Link
                                  key={item}
                                  href="#"
                                  className="block text-gray-600 hover:text-gray-900 transition-colors text-base"
                                >
                                  {item}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT ICONS */}
        <div className="flex-1 flex items-center justify-end">
          <NavIcons />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

import React from "react";
import styles from "../style";
import { logo } from "../assets";
import { footerLinks, socialMedia } from "../constants";

/**
 * Footer Component
 * Displays brand logo, footer navigation links, and social media icons.
 * Enhanced for readability, accessibility, and maintainability.
 */
const Footer = () => (
  <footer className={`${styles.flexCenter} ${styles.paddingY} flex-col bg-primary`}>
    {/* Top Section: Logo + Links */}
    <div className={`${styles.flexStart} md:flex-row flex-col mb-8 w-full`}>
      {/* Brand Logo and Description */}
      <div className="flex-1 flex flex-col justify-start mr-10">
        <img
          src={logo}
          alt="Hoobank Logo"
          className="w-[266px] h-[72px] object-contain"
        />
        <p className={`${styles.paragraph} mt-4 max-w-[312px] text-dimWhite`}>
          A new way to make payments easy, reliable, and secure.
        </p>
      </div>

      {/* Footer Links */}
      <div className="flex-[1.5] w-full flex flex-row justify-between flex-wrap md:mt-0 mt-10">
        {footerLinks.map((footerCategory) => (
          <div key={footerCategory.title} className="flex flex-col my-4 min-w-[150px]">
            <h4 className="font-poppins font-medium text-[18px] leading-[27px] text-white mb-4">
              {footerCategory.title}
            </h4>
            <ul className="list-none">
              {footerCategory.links.map((link, index) => (
                <li
                  key={link.name}
                  className={`font-poppins font-normal text-[16px] leading-[24px] text-dimWhite hover:text-secondary cursor-pointer ${
                    index !== footerCategory.links.length - 1 ? "mb-4" : "mb-0"
                  }`}
                >
                  {link.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    {/* Bottom Section: Copyright + Social Links */}
    <div className="w-full flex justify-between items-center md:flex-row flex-col pt-6 border-t border-t-[#3F3E45]">
      <p className="font-poppins font-normal text-center text-[16px] text-white mb-4 md:mb-0">
        © {new Date().getFullYear()} HooBank. All rights reserved.
      </p>

      <div className="flex flex-row gap-6">
        {socialMedia.map((social) => (
          <button
            key={social.id}
            onClick={() => window.open(social.link, "_blank")}
            className="cursor-pointer"
            aria-label={`Visit our ${social.id}`}
          >
            <img
              src={social.icon}
              alt={social.id}
              className="w-[21px] h-[21px] object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;

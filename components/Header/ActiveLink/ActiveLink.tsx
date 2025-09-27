"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./ActiveLink.module.css";

interface ActiveLinkProps {
  href: string;
  title: string;
}

const ActiveLink: React.FC<ActiveLinkProps> = ({ href, title }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`${styles.navLink} ${isActive && styles.active} `}
    >
      {title}
    </Link>
  );
};

export default ActiveLink;

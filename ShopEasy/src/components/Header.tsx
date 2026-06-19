"use client";
import electro from "../public/images/electro.png";
import Image from "next/image";

import Link from "next/link";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Header() {
  return (
    <header>
      <nav>
        <Link href="/">
          <Image
            src={electro}
            alt="MyShop"
            width={150}
            height={30}
            style={{
              width: "100px",
              height: "100px",
            }}
          />
        </Link>
        <div className="links">
          
          <ul>
            <li>
              <Link href="/" style={{color :"#1263eb"}}>Home</Link>
            </li>
            <li>
              <Link href="/products" style={{color :"#1263eb"}}>Products</Link>
            </li>
          </ul>
          <Link href="cart" style={{color :"#1263eb"}}>
            <ShoppingCartIcon />
          </Link>
        </div>
      </nav>
    </header>
  );
}



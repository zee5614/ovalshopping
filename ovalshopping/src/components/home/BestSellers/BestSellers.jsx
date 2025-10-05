import React from "react";
import Heading from "../Products/Heading";
import Product from "../Products/Product";
import {
  bestSellerOne,
  bestSellerTwo,
  bestSellerThree,
  bestSellerFour,
} from "../../../assets/images/index";

const BestSellers = () => {
  return (
    <div className="w-full pb-20">
      <Heading heading="Our Bestsellers" />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-3 xl:grid-cols-4 gap-10">
        <Product
          _id="1011"
          img={bestSellerOne}
          productName="Flower Base"
          price="35.00"
          color="Blank and White"
          badge={true}
          des="Elegant black and white flower base, perfect for modern interiors. Its minimalist design blends with any decor, making it ideal for fresh or artificial flowers."
        />
        <Product
          _id="1012"
          img={bestSellerTwo}
          productName="New Backpack"
          price="180.00"
          color="Gray"
          badge={false}
          des="This sleek gray backpack combines style and functionality for 
          everyday use. Made from durable, lightweight fabric, it features a spacious main 
          compartment with secure zippers, a padded section for laptops or tablets, and multiple side pockets
           for water bottles or accessories. The adjustable padded straps ensure all-day comfort, while 
           its modern minimalist design makes it perfect for school, work, travel, or casual outings."
        />
        <Product
          _id="1013"
          img={bestSellerThree}
          productName="Household materials"
          price="25.00"
          color="Mixed"
          badge={true}
          des="A set of assorted household materials in mixed colors, versatile 
          for everyday use. Durable, lightweight, and suitable for multiple home needs."
        />
        <Product
          _id="1014"
          img={bestSellerFour}
          productName="Travel Bag"
          price="220.00"
          color="Black"
          badge={false}
          des="Sleek and durable black travel bag, designed with spacious compartments and sturdy zippers. Lightweight yet strong, it’s perfect for weekend getaways, business trips, 
          or daily use. Comfortable straps and a stylish finish make it both practical and modern."
        />
      </div>
    </div>
  );
};

export default BestSellers;
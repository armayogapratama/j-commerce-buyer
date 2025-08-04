"use client";

import Cookies from "js-cookie";

const token = Cookies.get("Authorization");

export const productLists = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_PRODUCT_URL}/api/products/lists`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.json();
  } catch (error) {
    console.log(error);
  }
};

export const productDetail = async (id: number) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_PRODUCT_URL}/api/products/list/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.json();
  } catch (error) {
    console.log(error);
  }
};

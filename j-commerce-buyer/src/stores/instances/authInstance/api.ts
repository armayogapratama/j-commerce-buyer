"use client";

import Cookies from "js-cookie";

const token = Cookies.get("Authorization");
export const loginUser = async (email: string, password: string) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_USER_URL}/api/users/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      }
    );

    console.log(response, "ini response");

    return response.json();
  } catch (error) {
    console.log(error);
  }
};

export const registerUser = async (
  email: string,
  password: string,
  name: string
) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_USER_URL}/api/users/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, name, token }),
      }
    );

    console.log(response, "ini response");

    return response.json();
  } catch (error) {
    console.log(error);
  }
};

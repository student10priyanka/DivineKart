"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import {
  registerSchema,
  type RegisterFormData,
} from "@/lib/validations/registerSchema";


export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

async function onSubmit(data: RegisterFormData) {
  try {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
      }),
    });

    const result = await response.json();

    if (result.success) {
      alert("Registration Successful 🎉");
      console.log(result);
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error(error);
    alert("Server Error");
  }
}
  return (
    <div className="rounded-2xl border border-gray-700 bg-black p-8 shadow-sm">
      <h1 className="mb-2 text-4xl font-bold text-white">
        Create Account
      </h1>

      <p className="mb-8 text-gray-400">
        Join DivineKart today
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <div>
          <Input
  label="Full Name"
  placeholder="Enter your name"
  {...register("name")}
  error={errors.name?.message}
/>
        </div>

        <div>
          <Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  {...register("email")}
  error={errors.email?.message}
/>
        </div>

        <div>
          <Input
  label="Phone"
  placeholder="9876543210"
  {...register("phone")}
  error={errors.phone?.message}
/>
        </div>

        <div>
          <Input
  label="Password"
  type="password"
  placeholder="Enter password"
  {...register("password")}
  error={errors.password?.message}
/>
        </div>

        <div>
          <Input
  label="Confirm Password"
  type="password"
  placeholder="Confirm password"
  {...register("confirmPassword")}
  error={errors.confirmPassword?.message}
/>
        </div>

        <Button type="submit">
          Create Account
        </Button>

        <p className="text-center text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-orange-500 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
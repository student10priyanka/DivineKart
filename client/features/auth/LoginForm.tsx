"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import {
  loginSchema,
  type LoginFormData,
} from "@/lib/validations/loginSchema";

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("Login Successful 🎉");
        router.push("/");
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
        Login
      </h1>

      <p className="mb-8 text-gray-400">
        Welcome Back
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          error={errors.email?.message}
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          {...register("password")}
          error={errors.password?.message}
        />

        <Button type="submit">
          Login
        </Button>
      </form>
    </div>
  );
}
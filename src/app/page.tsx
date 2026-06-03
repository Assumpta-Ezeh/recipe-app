import { Hero } from "@/components/home/hero";
import { Filter } from "@/components/home/filter";
import { Product } from "@/components/product";
import { Products } from "@/components/home/products";
import { LoginForm } from "@/components/login-form";
import Link from "next/link";

interface HomeProps {
  searchParams: Promise<
  {
    category?: string
  }>
}
export default async function Home ({searchParams}: HomeProps) {
  const {category} = await searchParams
  const res = await fetch("https://dummyjson.com/products?limit=30");
  const data = await res.json()
  const products = (data?.products || []) as unknown as Product[];

  return (
<div className="bg-black flex flex-col justify-center items-center gap-3 h-[100dvh]">
      <h1 className="text-4xl">My Home Screen</h1>
      <Link href='/login' className="p-1 pl-2 pr-2 rounded-2xl bg-white text-black">Login</Link>
    </div>
  );
}
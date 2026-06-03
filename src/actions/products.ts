"use server"

import prisma from "@/lib/prisma"

export async function getProducts() {
    try {
        const products = await prisma.product.findMany({
            select: {
                id: true,
                name: true,
                image: true,
                cuisine: true,
                rating: true,
            }
        })
        return products
    } catch (error) {
        return []
    }
}

export type Products = Awaited<ReturnType<typeof getProducts>>

export async function getProduct(productId: string) {
    try{
        return await prisma.product.findUnique({
            where: {
                id: productId,
            },
        });
    } catch (error) {
        return null;
    }
}
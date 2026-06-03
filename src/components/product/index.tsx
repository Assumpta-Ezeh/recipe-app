"use client"
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { Card } from "../ui/card";
import { Heart } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";


interface Props{
    data: Product
}
export function Product ({data}: Props) {
    const router = useRouter();
    const [like, setLike] = useState(true)
    return (
        <Card onClick={() => {
            router.push(`/p/${data.id}`)
        }} style={ {backgroundImage: `url(${data.images[0]})`}}
        className="h-60 text-white bg-cover bg-center bg-no-repeat flex p-0">
           <div className="bg-black/40 flex-1 flex-col justify-end p-4">
           <div className="flex justify-end mb-30">
             <button
            onClick={()=>{
                if (!like) {
                    setLike(true)
                } 
                else {
                     setLike(false)
                }
                }}
            >
            <Heart size={20} className={`${ like ? 'fill-white/90' : 'fill-pink-500'} stroke-0` }/>
          </button>
           </div>
             <h4>{data.title}</h4>
             <p className="text-xs font-light">{data.description}</p>
            
           </div>
        </Card>
    );
}
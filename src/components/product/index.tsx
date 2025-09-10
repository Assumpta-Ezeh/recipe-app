import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { Card } from "../ui/card";

interface Props{
    data: Product
}
export function Product ({data}: Props) {
    return (
        <Card style={{backgroundImage: `url(${data.image})`}}
        className="h-60 text-white bg-cover bg-center bg-no-repeat flex p-0">
           <div className="bg-black/40 flex-1 flex flex-col justify-end p-4">
             <h4>Test Product</h4>
            <div className="flex gap-2 items-center">
                <Avatar>
                    <AvatarFallback>JH</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <h5 className="text-sm font-medium">Humphrey Joshua</h5>
                    <p className="text-xs font-light">lorem ipsum dolor sit amet</p>
                </div>
            </div>
           </div>
        </Card>
    )
}
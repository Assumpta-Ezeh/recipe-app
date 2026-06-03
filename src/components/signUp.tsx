import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SignUp({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Sign Up your New Account</CardTitle>
          <CardDescription>
            Enter your Personal Details below to create a new to account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="Firstname">Firstname</Label>
                <Input
                  id="first"
                  type="text"
                  placeholder="Firstname"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="Lastname">Lastname</Label>
                <Input id="last" type="text" placeholder="Lastname" required />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="Others">Other Name</Label>
                <Input id="other" type="text" placeholder="name" />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="Address">Home Address</Label>
                <Input
                  id="address"
                  type="text"
                  placeholder="No. 12 odual street, Imo State"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="Gender">Gender</Label>
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Gender</SelectLabel>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="password">Create New Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="password">Confirm New Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Confirm password"
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <Button type="submit" className="w-full">
                  <a href="/login">Login</a>
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

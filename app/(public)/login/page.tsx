import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Ripple } from "@/components/ui/ripple";
import { Separator } from "@/components/ui/separator";
import { ChevronRight } from "lucide-react";

const LoginPage = () => {
  return (
    <Card className="w-full h-full rounded-4xl p-8">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
        <CardDescription>
          Sign in to your venue management workspace.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                className="p-4 rounded-sm"
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input id="password" type="password" required className="p-4 rounded-sm"/>
            </div>
            <div className="flex justify-between">
              <FieldGroup className="mx-auto w-56">
                <Field orientation="horizontal">
                  <Checkbox
                    id="terms-checkbox-basic"
                    name="terms-checkbox-basic"
                  />
                  <FieldLabel htmlFor="terms-checkbox-basic" className="text-accent">
                    Save ID
                  </FieldLabel>
                </Field>
              </FieldGroup>
              <a
                href="#"
                className="ml-auto inline-block text-sm underline-offset-4 hover:underline text-gray-500"
              >
                Forgot your password?
              </a>
            </div>
            <Button className="w-full py-6 bg-black rounded-sm">Login</Button>
          </div>
          <CardAction className="flex justify-center w-full items-center">
            <small className="">Not a partner yet?</small>
          <Button variant={"link"}>Sign up</Button>
        </CardAction>
        <Separator className="mt-2" />
        <div className="bg-blue-950 flex flex-col gap-1 p-6 rounded-md relative">
        <Ripple className="absolute inset-0 mask-[radial-gradient(ellipse_at_center,white,transparent_80%)] motion-reduce:hidden" color="#38BDF8"/>
          <p className="text-accent">Looking to manage your venue?</p>
          <small className="text-accent text-xs">Request an invite to this platform</small>
          <Button variant={"link"} className="text-accent w-max p-0 mt-3" size={"xs"}>Get Started <ChevronRight/></Button>
        </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default LoginPage;

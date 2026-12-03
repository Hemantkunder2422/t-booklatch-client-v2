"use client"

import { Field, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Mail } from "lucide-react"
import Link from "next/link"
import { PasswordInput } from "./password-input"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSignin } from "../api/auth.mutations"


const LoginForm = () => {
    const router = useRouter()
    const next = useSearchParams().get("next")
    const signIn = useSignin()

    const handleLogin = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = new FormData(e.currentTarget)
        signIn.mutateAsync(
            { email: String(form.get("email")), password: String(form.get("password")) },
            { onSuccess: () => router.replace(next?.startsWith("/") && !next.startsWith("//") ? next : "/") }
        )

    }
    return (
        <form method="post" className="flex flex-col gap-5 short:gap-4" onSubmit={handleLogin}>
            <FieldGroup className="gap-4">
                {/* The label sits on a card, so give it the card color instead of the page color */}
                <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                    or sign in with email
                </FieldSeparator>

                <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <InputGroup className="h-10 rounded-md">
                        <InputGroupAddon>
                            <Mail aria-hidden="true" />
                        </InputGroupAddon>
                        <InputGroupInput
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@company.com"
                            required
                        />
                    </InputGroup>
                </Field>

                <Field>
                    <div className="flex items-center justify-between">
                        <FieldLabel htmlFor="password">Password</FieldLabel>
                        {/* TODO: point to the forgot-password page once it exists */}
                        <Link
                            href="#"
                            className="text-label text-foreground underline-offset-4 hover:underline"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    <PasswordInput
                        id="password"
                        name="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        required
                    />
                </Field>

                <Field orientation="horizontal">
                    <Checkbox id="remember" name="remember" />
                    <FieldLabel htmlFor="remember">Keep me signed in</FieldLabel>
                </Field>
            </FieldGroup>

            {/* High-emphasis "inverse" button: near-black in light mode, light in dark mode */}
            <Button
                type="submit"
                size="lg"
                className="h-10 w-full bg-foreground text-background hover:bg-foreground/85"
            >
                Sign in
            </Button>
        </form>
    )
}

export default LoginForm
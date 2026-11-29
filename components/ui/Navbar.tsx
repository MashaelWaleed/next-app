import {LogOutIcon, 
  BookOpenIcon,
  CreditCardIcon,
  GraduationCap,
  ZapIcon,
} from "lucide-react"
import Link from "next/link"
import { Button } from "./button"

import { Show, SignOutButton, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
const Navbar = () => {
  return (
    <nav className="border-shadow-sm flex items-center justify-between border-b border-gray-200 bg-background px-6 py-2">
      <Link
        href={"/"}
        className="font-extraabold flex items-center gap-2 text-lg text-primary"
      >
        Mclass <GraduationCap className="size-6 text-primary" />
      </Link>

      <div className="item-center flex space-x-1 sm:space-x-4">
        <Link
          href={"/courses"}
          className="flex items-center gap-1 rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
        >
          <BookOpenIcon className="size-6 text-muted-foreground" />
          <span className="hidden sm:inline">Courses</span>
        </Link>
        <Link
          href={"/pro"}
          className="flex items-center gap-1 rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
        >
          <ZapIcon className="size-6 text-muted-foreground" />
          <span className="hidden sm:inline">Pro</span>
        </Link>

        <Show when="signed-in">
          <Link href={"/billing"}>
            <Button
              variant={"outline"}
              size={"sm"}
              className="flex items-center gap-2 text-black"
            >
              <CreditCardIcon className="size-4" />
              <span className="hidden sm:inline">Billing</span>
            </Button>
          </Link>
        </Show>

        {/* this will only be shown if user is signed in */}
        <UserButton />

        <Show when="signed-in">
          <SignOutButton>
            <Button
              variant="outline"
              size="sm"
              className="hidden items-center gap-2 text-black sm:flex"
            >
              <LogOutIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Log out</span>
            </Button>
          </SignOutButton>
        </Show>

        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="outline" size="sm">
              Log in
            </Button>
          </SignInButton>

          <SignUpButton mode="modal">
            <Button size="sm">Sign Up</Button>
          </SignUpButton>
        </Show>
      </div>
    </nav>
  )
}

export default Navbar

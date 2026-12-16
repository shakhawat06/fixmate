"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

const menuItemsByRole = {
  customer: [
    { title: 'Dashboard', href: '/dashboard/customer' }
  ],
  technician: [
    { title: 'Dashboard', href: '/dashboard/technician' }
  ],
  admin: [
    { title: 'Dashboard', href: '/dashboard/admin' }
  ]
}

export function AvatarDropdown({user}) {
  const role = user.role
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="rounded-full"><Avatar>
          {/* <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" /> */}
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar></Button>} />
      <DropdownMenuContent className="w-32">
        <DropdownMenuGroup>
          {
            menuItemsByRole[role].map((project) => (<>
              <DropdownMenuItem><Link href={project.href}>Dashboard</Link></DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              </>
            ))
          }

          
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

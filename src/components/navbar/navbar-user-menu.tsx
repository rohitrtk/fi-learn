'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { signOut } from 'next-auth/react';
import { CircleUser, LogOut, Settings } from 'lucide-react';

type Props = {
  user: {
    id?: string;
    name: string;
    email: string;
  };
};

const NavbarUserMenu = ({ user }: Props) => {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon' className='outline-0'>
          <Avatar>
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-50' align='end'>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuItem disabled>
            <CircleUser />
            <div className='flex flex-col items-start justify-center'>
              <span className='truncate font-semibold capitalize'>
                {user.name}
              </span>
              <span className='text-[10px] font-semibold'>{user.email}</span>
            </div>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings />
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => signOut({ callbackUrl: '/' })}
            className='flex items-center justify-start cursor-pointer'
            variant='destructive'
          >
            <LogOut /> Sign Out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NavbarUserMenu;

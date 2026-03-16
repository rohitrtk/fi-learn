'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { Button } from '@/components/ui/button';
import { Unplug, Wallet } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { WalletMetamask } from '@web3icons/react';

const NavbarWalletButton = () => {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  return isConnected ? (
    <div className='flex items-center gap-3'>
      <span className='text-sm text-muted-foreground'>
        {address?.slice(0, 6)}...{address?.slice(-4)}
      </span>
      <Button variant='outline' onClick={() => disconnect()} size='icon'>
        <Unplug />
      </Button>
    </div>
  ) : (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger>
        <Button size='icon-lg' variant='outline'>
          <Wallet />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-50' align='end'>
        <DropdownMenuGroup>
          {connectors.map((connector) => (
            <DropdownMenuItem
              key={connector.name}
              disabled={isPending}
              onClick={() => connect({ connector })}
            >
              <WalletMetamask variant='branded' />
              Connect {connector.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NavbarWalletButton;

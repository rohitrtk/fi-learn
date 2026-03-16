import { auth } from '@/auth';
import NavbarUserMenu from './navbar-user-menu';
import NavbarSignInButton from './navbar-sign-in-button';
import NavbarLogo from './navbar-logo';
import NavbarToggleTheme from './navbar-toggle-theme';
import NavbarWalletButton from './navbar-wallet-button';
import { Separator } from '../ui/separator';

const Navbar = async () => {
  const session = await auth();

  const user = session?.user
    ? {
        id: session.user.id,
        name: session.user.name || '',
        email: session.user.email || '',
      }
    : null;

  return (
    <nav className='fixed top-0 left-0 right-0 z-50 border-b bg-background backdrop-blur-sm'>
      <div className='max-w-6xl mx-auto px-6 py-4 flex justify-between'>
        <NavbarLogo />
        <div className='flex items-center justify-center gap-4'>
          <NavbarToggleTheme />
          <NavbarWalletButton />
          <Separator orientation='vertical' />
          {user ? <NavbarUserMenu user={user} /> : <NavbarSignInButton />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

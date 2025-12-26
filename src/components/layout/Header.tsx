import AuthPanel from "../AuthPanel";

function Header() {
  return (
    <header className='h-14 border-b bg-card px-6 flex items-center justify-between'>
      <span className='text-sm text-muted-foreground'>
        Realtime SaaS Dashboard
      </span>
      <AuthPanel />
    </header>
  );
}

export default Header;

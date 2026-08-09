import CONST from "./_constants/def";

function Header() {
    const MenuItems = [
        { name: 'Projects', link: CONST.FRONT.PAGES.TOP.path },
        { name: 'Assets', link: CONST.FRONT.PAGES.ASSETS.path },
        { name: 'Tickets', link: CONST.FRONT.PAGES.TICKET.path },
        { name: 'Settings', link: CONST.FRONT.PAGES.SETTING.path },
    ];

  const GoToTop = () => {
    window.location.href = CONST.FRONT.PAGES.TOP.path;
  }

  return (
    <header className="bg-gray-800 text-white p-4">
      <h1 className="text-xl font-bold" onClick={GoToTop} style={{ cursor: 'pointer' }}>
        {CONST.APP_NAME}
      </h1>
      <div className="mt-4 flex w-full justify-between">
        {MenuItems.map((item, index) => {
        return (
          <a key={index} href={item.link} className="text-white hover:text-gray-400">
            {item.name}
          </a>
        );
        })}
      </div>
    </header>
  );
}

export default Header;
import { NavLink } from "react-router-dom";
export default function Headers() {
  const items = [
    {
      title: "Home",
      path: "/",
    },
    {
      title: "All doctors",
      path: "/doctor-lists",
    },
    {
      title: "About",
      path: "/about",
    },
    {
      title: "Contact",
      path: "/contact",
    },
  ];
  return (
    <>
      <header className="">
        <div></div>
        <nav>
          <ul>
            {items.map((item) => (
              <li key={item.title}>
                <NavLink to={item.path}>{item.title}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}

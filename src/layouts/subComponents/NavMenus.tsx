"use client";
import headerMenuData from "@/data/header-menu/menuData";
import ThemeLink from "@/components/ThemeLink";
import { MenuItem, Submenu } from "@/types/menu-d-t";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

interface NavMenusProps {
  menuData?: MenuItem[];
}

export default function NavMenus({ menuData }: NavMenusProps) {
  const menus = menuData || headerMenuData;
  const [hoveredMenu, setHoveredMenu] = useState<number | null>(null);
  const pathname = usePathname();

  const isMenuActive = (menu: MenuItem) => {
    if (menu.link && menu.link !== "#" && pathname === menu.link) {
      return true;
    }

    if (menu.submenus?.some((submenu) => submenu.link && pathname === submenu.link)) {
      return true;
    }

    return false;
  };

  // Renders nested submenus
  const renderSubmenu = (submenus: Submenu[] = []) => {
    return submenus.map((submenu, i) => {
      if (submenu.submenus) {
        return (
          <li key={i} className="menu-item-has-children">
            <Link href={submenu.link || "#"}>{submenu.title}</Link>
            <ul className="tp-submenu submenu">
              {renderSubmenu(submenu.submenus)}
            </ul>
          </li>
        );
      }

      return (
        <li key={i}>
          <Link href={submenu.link || "#"}>
            {submenu.title}
          </Link>
        </li>
      );
    });
  };

  // Returns CSS class based on tag like 'Popular', 'Trending', or 'Hot'
  const getTagClass = (tag: string) => {
    switch (tag) {
      case 'Popular': return 'pop';
      case 'Trending': return 'new';
      case 'Hot': return 'hot';
      default: return '';
    }
  };

  return (
    <ul>
      {menus.map((menu) => {
        const hasDropdown = !!(menu.megaMenu || menu.smallMenu || menu.mediumMenu || menu.submenus?.length);
        return (
        <li
            key={menu.id}
            className={`${hasDropdown ? 'has-dropdown' : ''} ${menu.megaMenu || menu.smallMenu || menu.mediumMenu ? "p-static" : ""} ${hoveredMenu === menu.id || isMenuActive(menu) ? 'active' : ''}`}
            onMouseEnter={() => setHoveredMenu(menu.id)}
            onMouseLeave={() => setHoveredMenu(null)}
          >
            <Link href={menu.link}>
              {menu.title}
              {hasDropdown && menu.pluseIncon && (
                <span className="dropdown-btn"></span>
              )}
            </Link>

          {menu.megaMenu || menu.smallMenu || menu.mediumMenu ? (
            <div className={`tp-megamenu-wrapper ${menu.smallMenu ? "megamenu-small" : ""} mega-menu megamenu-white-bg`}>
              <div className="row gx-0">

                {menu.megaMenu &&
                  menu?.submenus?.map((submenu: Submenu, i: number) => (
                    <div key={i} className="col-xl-3">
                      <div className="tp-megamenu-list">
                        {submenu.title && (
                          <h4 className="tp-megamenu-title">{submenu.title}</h4>
                        )}
                        {submenu.megaMenu && (
                          <ul>
                            {submenu.megaMenu.map((item, j) => (
                              <li key={j}>
                                <ThemeLink href={item.link}>
                                  {item.title}
                                  {item.tag && (
                                    <span className={getTagClass(item.tag)}>{item.tag}</span>
                                  )}
                                </ThemeLink>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}

                {menu.smallMenu &&
                  menu?.submenus?.map((submenu: Submenu, i: number) => (
                    <div key={i} className="col-xl-4">
                      <div className="tp-megamenu-list">
                        {submenu.title && (
                          <h4 className="tp-megamenu-title">{submenu.title}</h4>
                        )}
                        {submenu.megaMenu && (
                          <ul>
                            {submenu.megaMenu.map((item, j) => (
                              <li key={j}>
                                <ThemeLink href={item.link}>
                                  {item.title}
                                  {item.tag && (
                                    <span className={getTagClass(item.tag)}>{item.tag}</span>
                                  )}
                                </ThemeLink>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}

                {menu.mediumMenu && (
                  <div className="col-xl-10">
                    <div className="row gx-0">
                      {menu?.submenus?.map((submenu: Submenu, i: number) => (
                        <div key={i} className="col-xl-3">
                          <div className="tp-megamenu-list">
                            {submenu.title && (
                              <h4 className="tp-megamenu-title">{submenu.title}</h4>
                            )}

                            {submenu.megaMenu && (
                              <ul>
                                {submenu.megaMenu.map((item, j) => (
                                  <li key={j}>
                                    <ThemeLink href={item.link}>
                                      {item.title}
                                      {item.tag && (
                                        <span className={getTagClass(item.tag)}>{item.tag}</span>
                                      )}
                                    </ThemeLink>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      ))}

                      {/* extra thumb render */}
                      {menu.menuThumb?.isThumb && (
                        <div className="col-xl-2">
                          <div className="tp-megamenu-list">
                            <div className="tp-megamenu-thumb">
                              <Image
                                src={menu.menuThumb.thumbSrc}
                                alt={menu.menuThumb.thumbAlt || ""}
                                width={300}
                                height={300}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

          ) : menu.submenus ? (
            <ul className="tp-submenu submenu">
              {renderSubmenu(menu.submenus)}
            </ul>
          ) : null}
        </li>
      );
      })}
    </ul>
  );
}

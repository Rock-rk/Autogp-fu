import ReactDOM from 'react-dom/client';
import './index.scss';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import store from './store';
import 'normalize.css';
import './utils/i18n';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Provider } from 'react-redux';

// 强制二级下拉菜单显示在一级菜单右侧（仅处理被自动放到左侧的子菜单）
const forceSubmenuPopupToRight = () => {
  const leftPlacedPopups = document.querySelectorAll<HTMLElement>(
    '.ant-dropdown-menu-submenu-popup.ant-dropdown-menu-submenu-placement-leftTop, .ant-dropdown-menu-submenu-popup.ant-dropdown-menu-submenu-placement-leftBottom'
  );

  leftPlacedPopups.forEach((popup) => {
    const popupWidth = popup.getBoundingClientRect().width || popup.offsetWidth;
    const openSubmenus = document.querySelectorAll<HTMLElement>('.ant-dropdown-menu-submenu-open');
    const currentOpenSubmenu = openSubmenus[openSubmenus.length - 1];
    const submenuWidth = currentOpenSubmenu?.getBoundingClientRect().width || 160;
    const shiftX = popupWidth + submenuWidth + 8;

    popup.style.transform = `translateX(${shiftX}px)`;
    popup.style.transformOrigin = 'top left';
  });
};

const submenuPopupObserver = new MutationObserver(() => {
  requestAnimationFrame(forceSubmenuPopupToRight);
});

submenuPopupObserver.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['class', 'style'],
});

window.addEventListener('resize', forceSubmenuPopupToRight);


ReactDOM.createRoot(document.getElementById('root')!).render(
  <>
    <Provider store={store}>
        <RouterProvider router={router} />
    </Provider>
  </>
)
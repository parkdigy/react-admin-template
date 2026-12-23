/********************************************************************************************************************
 * 기본 레이아웃 컴포넌트
 * ******************************************************************************************************************/

import * as AdminLayout from '@pdg/react-admin-layout';
import MainRouter from '../../router';
import { type AdminUserMenuInfo } from '@const';

function makeMenuRoles(menuRoles: MenuRoles, info: AdminUserMenuInfo): void {
  if (info.uri) {
    menuRoles[info.id] = { read: info.read, write: info.write, export: info.export };
  }
  if (notEmpty(info.items)) {
    info.items.map((subInfo) => {
      makeMenuRoles(menuRoles, subInfo);
    });
  }
}

const DefaultLayout = () => {
  const { removeHtmlLoading } = useAppState();

  /********************************************************************************************************************
   * State
   * ******************************************************************************************************************/

  const [menu, setMenu] = useState<AdminLayout.MenuItem[]>();

  /********************************************************************************************************************
   * Function
   * ******************************************************************************************************************/

  /** 메뉴 목록 불러오기 */
  const loadMenuList = useCallback(() => {
    Const.Admin.User.menuList().then(({ data: items }) => {
      g.menu.setRoles(
        items.reduce((res, info) => {
          makeMenuRoles(res, info);
          return res;
        }, {} as MenuRoles)
      );

      setMenu([
        {
          id: 'dashboard',
          name: 'Dashboard',
          depth: 1,
          uri: '/',
          icon: 'Dashboard',
        },
        ...items.map<AdminLayout.MenuItem>((info) => {
          const menuItem: AdminLayout.MenuItem = {
            id: info.id,
            name: info.name,
            depth: info.depth,
            uri: info.uri,
            icon: info.icon,
          };
          if (info.items) {
            menuItem.items = [];
            info.items.forEach((subInfo) => {
              menuItem.items?.push({
                id: subInfo.id,
                name: subInfo.name,
                depth: subInfo.depth,
                uri: subInfo.uri || '',
              });
            });
          }
          return menuItem;
        }),
      ]);

      removeHtmlLoading();
    });
  }, [removeHtmlLoading]);

  /** 로그아웃 */
  const signOut = useCallback(() => {
    Const.Auth.signOut().then(() => {
      window.location.href = '/auth/signin';
    });
  }, []);

  /********************************************************************************************************************
   * Effect
   * ******************************************************************************************************************/

  useEventEffect(() => {
    loadMenuList();
  }, []);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  const logo = useMemo(
    () => (
      <div>
        <span style={{ color: env.isStaging ? 'magenta' : env.isProduction ? undefined : 'red' }}>{env.title}</span>
      </div>
    ),
    []
  );

  return menu ? (
    <>
      <AdminLayout.DefaultLayout
        logo={logo}
        menu={menu}
        appBarControl={
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant='text' onClick={signOut}>
              로그아웃
            </Button>
          </Box>
        }
      >
        <MainRouter />
      </AdminLayout.DefaultLayout>
    </>
  ) : null;
};

export default DefaultLayout;

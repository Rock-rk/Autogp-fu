import { Route } from 'react-router-dom';

const PrivateRoute = ({ element, ...rest }) => {
  // 临时关闭路由级 token 校验，未登录也允许访问。
  // 如需恢复，只需还原下方被注释的逻辑：
  // const token = getToken();
  // return (
  //   <Route
  //     {...rest}
  //     element={token ? element : null}
  //   />
  // );

  return (
    <Route
      {...rest}
      element={element}
    />
  );
};

export default PrivateRoute;

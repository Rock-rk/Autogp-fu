// 临时关闭登录拦截，让未登录也能使用功能。
// 保留代码便于恢复：原先会检测 token 并弹出登录提示。
export function RequireAuth({ children }) {
  // const token = getToken();
  // useEffect(() => {
  //   if (!token) {
  //     Modal.confirm({
  //       title: 'Not logged in',
  //       content: 'After login, you can use the full function. Do you want to log in?',
  //       okText: 'OK',
  //       cancelText: 'Cancel',
  //       onOk() {
  //         navigate('/login');
  //       },
  //       onCancel() {}
  //     });
  //   }
  // }, [token]);

  // 直接放行
  return children;
}

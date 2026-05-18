export function tokenLoss(_pathname: string) {
  // 临时关闭：后端已关闭token验证，不再需要跳转登录
  // 如果后端返回401，仅记录日志，不阻止用户继续使用
  console.warn('⚠️ 检测到401错误，但后端已关闭token验证，跳过登录跳转');
  // 原代码（已注释）：
  // alert('您的会话已过期，请重新登录。');
  // localStorage.clear();
  // localStorage.setItem("pathname",_pathname)
  // window.location.href = '/login';
};

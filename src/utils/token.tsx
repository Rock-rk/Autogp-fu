// 封装token相关的方法：存取删

const TOKENKEY = 'token_key'
const USERNAMEKEY = 'username'

function setToken(token){
  localStorage.setItem(TOKENKEY,token)
}

function getToken(){
  return localStorage.getItem(TOKENKEY)
}

function removeToken(){
  localStorage.removeItem(TOKENKEY)
}

// 获取用户名
function getUserName(){
  return localStorage.getItem(USERNAMEKEY)
}

export {
  setToken,getToken,removeToken,getUserName
}
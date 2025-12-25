// 判断时间点
export const getTime = () => {
  let message = ""
  let time = new Date().getHours()
  if (time <= 9) {
    message = "早上好"
  } else if (time <= 12) {
    message = "中午好"
  } else if (time <= 18) {
    message = "下午好"
  } else {
    message = "夜深了，注意休息"
  }
  return message
}

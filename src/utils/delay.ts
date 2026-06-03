/** 模拟网络延迟（200~600ms），用于展示 loading 态 */
export function delay<T>(data: T, min = 200, max = 600): Promise<T> {
  const ms = min + Math.floor(Math.random() * (max - min))
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/** 偶发失败模拟（用于演示错误态），rate 为失败概率 */
export function maybeFail(rate = 0): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => (Math.random() < rate ? reject(new Error('网络异常，请稍后重试')) : resolve()), 100)
  })
}

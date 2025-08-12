export type RequestOptions = {
  method?: 'GET' | 'POST';
  headers?: Record<string, string>;
  params?: Record<string, string>; // URL查询参数
  // 重试配置
  retry?: number; 
  retryDelay?: number
  data?: any; // POST请求体数据
};
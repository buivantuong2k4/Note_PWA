# Notes PWA (Ghi chú offline)

Ứng dụng ghi chú đơn giản, chạy offline và có thể cài đặt như ứng dụng (PWA).

## Tính năng
- Thêm / Xóa ghi chú, lưu cục bộ bằng IndexedDB (không cần mạng).
- Hoạt động offline nhờ Service Worker (precache assets, offline.html).
- Cài đặt lên Home Screen/desktop (manifest + beforeinstallprompt).

## Cấu trúc
```
public/
  index.html
  app.webmanifest
  sw.js
  offline.html
  css/styles.css
  js/app.js
  js/db.js
  icons/icon-192.png
  icons/icon-512.png
```
## Chạy local
```bash
npm i -g http-server
http-server ./public -p 8080
# Mở http://localhost:8080
```

## Triển khai (gợi ý)
- GitHub Pages / Netlify / Vercel (HTTPS sẵn).
- Push repo rồi bật Pages (branch `main`, folder `/public` hoặc root tùy cấu hình).

## Ghi chú PWA
- Manifest tối thiểu: name/short_name, start_url, display (standalone), icons 192/512, theme/background color.
- Service Worker phải đăng ký & có xử lý fetch; chạy trên HTTPS/localhost.
- Có offline.html để trải nghiệm tốt khi mất mạng.

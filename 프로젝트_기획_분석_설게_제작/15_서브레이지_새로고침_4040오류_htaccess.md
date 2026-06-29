# 15_서브레이지_새로고침_4040오류_htaccess
.htaccess 파일 public에 생성하기
```bash

Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]

```
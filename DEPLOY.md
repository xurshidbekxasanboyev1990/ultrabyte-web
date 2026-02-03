# ultrabyte.uz - VPS ga yuklash bo'yicha qo'llanma

## 1️⃣ VPS ga ulanish

```bash
ssh root@77.237.239.235
```

## 2️⃣ Nginx o'rnatish

```bash
sudo apt update
sudo apt install nginx -y
```

## 3️⃣ Papka yaratish

```bash
sudo mkdir -p /var/www/ultrabyte.uz
sudo chown -R www-data:www-data /var/www/ultrabyte.uz
```

## 4️⃣ Fayllarni yuklash (Local kompyuterdan)

PowerShell yoki CMD dan:
```bash
scp -r dist/ultrabyte-angular/browser/* root@YOUR_VPS_IP:/var/www/ultrabyte.uz/
```

Yoki FileZilla orqali:
- Host: 77.237.239.235
- Username: root
- Password: VPS parolingiz
- Port: 22
- Papka: /var/www/ultrabyte.uz/

## 5️⃣ Nginx konfiguratsiya

```bash
sudo nano /etc/nginx/sites-available/ultrabyte.uz
```

Quyidagini yozing:
```nginx
server {
    listen 80;
    server_name ultrabyte.uz www.ultrabyte.uz;
    root /var/www/ultrabyte.uz;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 6️⃣ Saytni aktivlashtirish

```bash
sudo ln -s /etc/nginx/sites-available/ultrabyte.uz /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx
```

## 7️⃣ SSL sertifikati (HTTPS)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d ultrabyte.uz -d www.ultrabyte.uz
```

## 8️⃣ Firewall sozlash

```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow ssh
sudo ufw enable
```

---

## ✅ Tayyor!

- 🌐 Sayt: https://ultrabyte.uz
- 🔐 Admin: https://ultrabyte.uz/admin
  - Username: `ultrabyteadmin`
  - Password: `ultrabyte123`

---

## 🔄 Yangilash (keyingi o'zgarishlarni yuklash)

Local kompyuterdan:
```bash
npm run build
scp -r dist/ultrabyte-angular/browser/* root@YOUR_VPS_IP:/var/www/ultrabyte.uz/
```

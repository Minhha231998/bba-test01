# 🚀GIT & JAVASCRIPT BASIC LESSON 1
===============================

## 📋Mục lục
1. [Cấu hình Git](#cấu-hình-git)
2. [Kết nối với GitHub](#kết-nối-với-github)
3. [Cài đặt Playwright](#cài-đặt-playwright)
4. [Đưa code lên GitHub](#đưa-code-lên-github)

## Cấu hình Git
1. Config **global username** 
- git config --global user.name "<tên bạn>"
2. Config **global email**
- git config --global user.email "<email của bạn>"
3. Config **branch default**
- git config --global init.defaultBranch main
4. Config **username cho 1 folder cụ thể**
- chạy terminal ở thư mục đó -> git config user.name "Tên Của Bạn"
5. config **user email cho 1 folder cụ thể:**
- chạy terminal ở thư mục đó -> git config user.email "Tên Của Bạn"
---
## Kết nối với GitHub
### 1. Giới thiệu
- Local Computer có sẵn Git -> Xác thực -> GitHub - web online thì cần **SSH Keys** => giúp **xác thực** đăng nhập trở nên dễ dàng hơn
- SSH Keys:
  - Private key: id_rsa (giữ bí mật)
  - Public key: id_rsa.pub (có thể gửi cho người khác)
- Được lưu ở ~/.ssh
("~" đại diện cho thư mục **Home**)

⚡**Home** ở Windows: C\Users\{username}

⚡**Home** ở Linux/ MacOS: /Users/{username}

### 2. Lệnh tạo SSH Keys:

> ssh-keygen -t rsa -b 4096 -C “your_email@example.com” 

**Steps:**
- Mở Git Bash trên máy local
- Thực hiện câu lệnh và xem ảnh bên dưới
- Nếu đã tạo SSH Key trước đó (khi check đến bước này sẽ hiển thị dòng *...id_rsa already exists* và hệ thống hỏi *Overwrite? (y/n)* thì không nên chọn Overwrite vì các kết nối với những repo trước đó sẽ bị ngắt). Chạy câu lệnh khác trong Git Bash của win để lấy lại SSH Key

![alt text](image-1.png)
![alt text](image.png)
![
    ![alt text](image-3.png)
](image-2.png)

⚡Chạy câu lệnh khác trong Git Bash của win để lấy lại SSH Key
- Màn hình sẽ hiển thị một đoạn mã dài bắt đầu bằng ssh-rsa AAAAB3NzaC1yc2E... và kết thúc bằng email của bạn (ví dụ: minhha231998@gmail.com). Copy toàn bộ rồi mang đi cấu hình.

![alt text](image-10.png)

### 3. Kết nối SSH: thêm vào GitHub

- Lấy nội dung: **cat ~/.ssh/id_rsa.pub
- Truy cập: https://github.com/settings/ssh/new để thêm ssh key


---
## Cài đặt Playwright
(Khởi tạo Playwright)

**Steps:**
- Tạo folder mới
- Mở folder bằng VS Code
- Open terminal
- Run:
  - npm init playwright@latest
  - **Liên tục gõ** "Enter" cho tới khi hiển thị hình như bên dưới
  
  
  ![alt text](image-4.png)
  ![alt text](image-5.png)
  ![alt text](image-6.png)
  ![alt text](image-7.png)
  ![alt text](image-8.png)

---
## Đưa code lên GitHub
> Flow: Tạo repo > Khởi tạo > Push code
### 1. Tạo repo
- Truy cập: https://github.com/new 
- Điền tên repository
- Chọn "Public"

### 2. Khởi tạo:

 - Khởi tạo repo local: git init 
 - Liên kết repository vừa tạo với Git: git remote add origin <ssh_link>
 - Thêm code: git add .
 - Thêm commit: git commit -m "init project"
 - Push code: git push origin main

 ![alt text](image-9.png)

### 3. Push code
 - git push origin main
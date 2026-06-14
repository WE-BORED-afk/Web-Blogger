# Web Blogger

บล็อกส่วนตัวที่สร้างด้วย Next.js — เปิดเว็บแล้วเจอหน้าบล็อกทันที ไม่มีหน้า Home แยก

## คุณสมบัติ

- หน้าแรก (`/`) แสดงรายการบทความทั้งหมด
- อ่านบทความที่ `/{slug}` เช่น `/welcome`
- เขียนบทความด้วย Markdown ใน `content/posts/`
- พร้อม deploy บน Vercel

## เริ่มต้นใช้งาน

```bash
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000)

## เพิ่มบทความใหม่

สร้างไฟล์ `.md` ใน `content/posts/`:

```markdown
---
title: ชื่อบทความ
date: 2026-06-14
excerpt: คำอธิบายสั้นๆ
---

เนื้อหาบทความ...
```

## Deploy บน Vercel

1. Push โปรเจกต์ไป GitHub
2. ไปที่ [vercel.com/new](https://vercel.com/new)
3. Import repository `Web-Blogger`
4. Vercel จะตรวจจับ Next.js อัตโนมัติ — กด Deploy
5. (แนะนำ) ตั้งค่า Environment Variable `NEXT_PUBLIC_SITE_URL` เป็น URL ของเว็บ

## โครงสร้างโปรเจกต์

```
content/posts/     # บทความ Markdown
src/app/page.tsx   # หน้าบล็อก (หน้าแรก)
src/app/[slug]/    # หน้าอ่านบทความ
src/lib/posts.ts   # อ่านและแปลง Markdown
src/lib/site.ts    # ตั้งชื่อบล็อกและคำอธิบาย
```

## ปรับแต่งบล็อก

แก้ไข `src/lib/site.ts` เพื่อเปลี่ยนชื่อ คำอธิบาย และชื่อผู้เขียน

---
title: "从能访问到可回滚：Linux上的Web应用部署"
date: "2026-07-01"
publishedAt: "2026-12-14"
updated: "2026-12-14"
archiveMonth: "2026-07"
backfilled: true
author: "杨青松"
tags: ["部署", "Linux", "Nginx"]
excerpt: "围绕静态文件、SPA回退、版本目录和健康检查，整理一次可验证、可回滚的部署流程。"
coverImage: "/covers/deploy.svg"
---

# 从能访问到可回滚：Linux上的Web应用部署

部署完成后，首页能打开只是第一个检查点。接口、静态文件、客户端路由和旧版本页面都需要考虑。

## 入口文件与静态资源的缓存策略不同

带内容哈希的JS和CSS适合长期缓存，入口HTML则需要及时更新。否则用户可能持续得到旧HTML，或者新HTML引用的文件还没有上传。

部署时先上传新资源，再切换入口，并保留旧资源供已经打开的页面继续使用。仅保留旧版本目录用于回滚，并不自动保证旧页面能继续加载懒加载资源：资源URL本身也要能够定位到旧版本，或者放在保留历史哈希文件的共享目录。

## 先匹配静态文件，再处理SPA路由

以下配置片段假设服务监听本地8000端口，前端产物在`current`目录。路径要按实际部署调整：

```nginx
server {
    listen 80;
    root /srv/demo-app/current;

    location /api/ {
        proxy_pass http://127.0.0.1:8000;
    }

    location /assets/ {
        try_files $uri =404;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

`proxy_pass`此处没有附加URI，API路径按该配置传递。更改末尾斜杠或URI部分之前，需要核对实际转发路径。`try_files`行为见[Nginx官方文档](https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files)。

静态资源请求不存在时应返回404，不能一律回退到HTML。否则JS加载器或PDF下载功能收到200，却拿到完全不同的内容。

## 用版本目录缩小切换窗口

不要先清空正在服务的目录，再解压新版本。可以先准备独立目录，检查完整性以后原子切换符号链接。以下仅演示GNU/Linux上、同一文件系统内的入口切换：

```bash
set -euo pipefail
APP_ROOT=/srv/demo-app
RELEASE_ID=20260701-120000
NEXT_RELEASE="$APP_ROOT/releases/$RELEASE_ID"

test -s "$NEXT_RELEASE/index.html"
ln -s "$NEXT_RELEASE" "$APP_ROOT/current.next"
mv -Tf "$APP_ROOT/current.next" "$APP_ROOT/current"
```

实际脚本应生成唯一版本号，避免并行部署争用`current.next`。构建输出、文件权限、版本化资源访问和健康检查，也要在切换前后分别验证。

## 应用回滚与数据库回滚分别设计

前端入口通常可以切回上一版本，数据库迁移却可能不可逆。新增字段、删除字段和改变数据结构，需要检查新旧应用能否短期兼容。

为每次发布记录版本标识、构建结果、目标环境和回滚入口。构建通过、代码合并与生产环境生效是不同状态，不能用一个“已完成”替代。

## 一套实际可执行的验收顺序

先检查首页与关键路由，再直接请求一个JS文件和PDF附件，确认内容类型及文件签名；接着测试API与鉴权；最后检查旧页面是否还能加载所需资源。

模拟失败也很重要：新版本缺少文件、服务启动失败、健康检查不通过时，脚本应该停止切换，或恢复上一版本。发布日志需要留下可定位的原因。

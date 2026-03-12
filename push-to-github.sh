#!/bin/bash

# AI工具平台 - 推送代码到 GitHub

echo "================================"
echo "  推送代码到 GitHub"
echo "================================"
echo ""

# 进入正确的目录
cd /Users/shengweilan/WorkBuddy/20260312113511/ai-tools-platform

# 检查是否已经是 Git 仓库
if [ -d ".git" ]; then
    echo "✅ Git 仓库已存在"
else
    echo "1. 初始化 Git 仓库..."
    git init
    echo ""
fi

# 配置 Git 用户信息（如果还没配置）
echo "2. 配置 Git 用户信息..."
echo "请输入你的 GitHub 用户名："
read username
echo "请输入你的邮箱："
read email

git config --global user.name "$username"
git config --global user.email "$email"
echo "✅ 配置完成"
echo ""

# 添加所有文件
echo "3. 添加所有文件到暂存区..."
git add .
echo "✅ 文件已添加"
echo ""

# 提交代码
echo "4. 提交代码..."
git commit -m "首次提交：AI工具平台"
echo "✅ 提交完成"
echo ""

# 连接到 GitHub 仓库
echo "5. 连接到 GitHub 仓库..."
echo "请输入你的 GitHub 仓库地址（格式：https://github.com/用户名/仓库名.git）："
read repo_url

git remote add origin "$repo_url"
echo "✅ 已连接到 $repo_url"
echo ""

# 设置分支名
echo "6. 设置分支名为 main..."
git branch -M main
echo "✅ 分支已设置"
echo ""

# 推送代码
echo "7. 推送代码到 GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "================================"
    echo "  推送成功！"
    echo "================================"
    echo ""
    echo "你的代码已成功推送到 GitHub！"
    echo "现在可以在 https://github.com/$username/ai-tools-platform 查看你的代码"
else
    echo ""
    echo "================================"
    echo "  推送失败"
    echo "================================"
    echo ""
    echo "可能的原因："
    echo "1. 仓库地址不正确"
    echo "2. 需要认证（用户名/密码或Token）"
    echo "3. 网络问题"
    echo ""
    echo "请检查后重试"
fi

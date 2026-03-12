#!/bin/bash

# AI工具平台 - 快速部署脚本
# 使用方法：bash deploy.sh

echo "================================"
echo "  AI工具平台 - 快速部署"
echo "================================"
echo ""

# 检查是否安装了必要的工具
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ $1 未安装"
        return 1
    else
        echo "✅ $1 已安装"
        return 0
    fi
}

echo "1. 检查环境..."
check_command node
check_command npm
check_command git
echo ""

# 选择部署方式
echo "2. 选择部署方式："
echo "   1) 本地预览构建结果"
echo "   2) 部署到 Vercel"
echo "   3) 部署到 Netlify"
echo ""
read -p "请输入选项 (1/2/3): " choice

case $choice in
    1)
        echo ""
        echo "3. 开始构建..."
        npm run build

        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ 构建成功！"
            echo ""
            echo "4. 启动预览服务器..."
            npm run preview
        else
            echo ""
            echo "❌ 构建失败！"
            exit 1
        fi
        ;;

    2)
        echo ""
        echo "3. 检查 Vercel CLI..."
        if check_command vercel; then
            echo ""
            echo "4. 开始部署到 Vercel..."
            vercel --prod
        else
            echo ""
            echo "正在安装 Vercel CLI..."
            npm install -g vercel
            echo ""
            echo "4. 开始部署到 Vercel..."
            vercel --prod
        fi
        ;;

    3)
        echo ""
        echo "3. 检查 Netlify CLI..."
        if check_command netlify; then
            echo ""
            echo "4. 开始部署到 Netlify..."
            netlify deploy --prod
        else
            echo ""
            echo "正在安装 Netlify CLI..."
            npm install -g netlify-cli
            echo ""
            echo "4. 开始部署到 Netlify..."
            netlify deploy --prod
        fi
        ;;

    *)
        echo "❌ 无效的选项"
        exit 1
        ;;
esac

echo ""
echo "================================"
echo "  部署完成！"
echo "================================"

## 部署开发环境
 
1. 下载并安装node.js

   node 14

2. 安装依赖

    ```
    npm install --registry=http://master.repository.dev2.inner.bessystem.com:8081/repository/datacool-npm-hosted/
    ```
    各地根据实际情况更改npm仓库地址
    
3. 根据需求，选择执行以下的命令

   - 启动开发服务器，并自动热重载
   ```
       npm run dev
   ```
   
   - 构建工程
   ```
       npm run build
   ```
   
   - 代码规范检测和自动fix
   ```
       npm run lint
   ```

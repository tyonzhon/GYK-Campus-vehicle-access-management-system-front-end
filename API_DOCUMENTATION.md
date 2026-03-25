# 智慧校园车辆管理系统 - 前端 API 对接文档

本文档旨在为后端开发人员提供前端所需的 API 接口说明、数据结构及操作逻辑。前端采用 React + Vite 构建，后端建议使用 Java Spring Boot 实现。

## 1. 基础信息

- **Base URL**: `/api/v1` (已在 Vite 中配置代理，转发至 `http://localhost:8080`)
- **Content-Type**: `application/json`
- **身份验证**: 
  - 采用 JWT (JSON Web Token) 机制。
  - 登录成功后，后端需返回 `token`。
  - 前端会将 `token` 存储在 `localStorage` 中。
  - 后续所有请求均会在 Header 中自动携带：`Authorization: Bearer <token>`。
- **全局错误处理**:
  - `401 Unauthorized`: 前端会自动清除本地存储并跳转至登录页。
  - 业务错误: 后端应返回标准 JSON 格式，例如：`{ "message": "错误描述" }`。

---

## 2. 认证接口 (Authentication)

### 2.1 用户登录
- **Endpoint**: `POST /auth/login`
- **Request Body**:
  ```json
  {
    "username": "admin",
    "password": "password123"
  }
  ```
- **Response (Success)**:
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "username": "admin",
      "role": "admin",
      "name": "超级管理员"
    }
  }
  ```

---

## 3. 管理员模块 (Admin)

### 3.1 用户权限管理
- **获取用户列表**: `GET /admin/users`
- **新增/编辑用户**: `POST /admin/users` (新增) / `PUT /admin/users/{id}` (编辑)
  - **Body**: `{ "account": "string", "name": "string", "phone": "string", "role": "admin|security|faculty" }`
- **重置密码**: `POST /admin/users/{id}/reset-password`
- **删除用户**: `DELETE /admin/users/{id}`

### 3.2 车辆档案管理
- **获取档案列表**: `GET /admin/vehicles`
- **新增/编辑档案**: `POST /admin/vehicles` / `PUT /admin/vehicles/{id}`
  - **Body**: `{ "plate": "string", "owner": "string", "brand": "string", "color": "string" }`
- **加入黑名单**: `POST /admin/vehicles/blacklist`
  - **Body**: `{ "plate": "string", "reason": "string" }`
- **导出车辆档案**: `GET /admin/vehicles/export?date={date}`
  - **说明**: 该接口应返回 CSV 文件流（Blob），前端将通过创建临时链接触发直接下载。
  - **建议 Header**: `Content-Type: text/csv; charset=utf-8`, `Content-Disposition: attachment; filename=vehicles_export.csv`

### 3.3 审批中心
- **获取待审批列表**: `GET /admin/approvals`
- **通过审批**: `POST /admin/approvals/{id}/approve`
- **驳回审批**: `POST /admin/approvals/{id}/reject`
  - **Body**: `{ "reason": "string" }`

### 3.4 车位管理
- **获取车位状态**: `GET /admin/parking/spots`
- **释放车位**: `POST /admin/parking/spots/{id}/release`
- **更新车位信息**: `PUT /admin/parking/spots/{id}`
  - **Body**: `{ "zone": "string", "status": "string" }`

### 3.5 进出数据管理
- **获取统计数据**: `GET /admin/stats/entry-exit`
- **筛选记录**: `GET /admin/records/entry-exit?startDate={date}&endDate={date}&gate={string}`
- **导出记录数据**: `GET /admin/records/entry-exit/export?date={date}`
  - **说明**: 该接口应返回 CSV 文件流（Blob）。
  - **建议 Header**: `Content-Type: text/csv; charset=utf-8`, `Content-Disposition: attachment; filename=entry_exit_export.csv`

### 3.6 系统维护
- **同步系统数据**: `POST /admin/system/sync`
- **数据库备份**: `POST /admin/system/backup`

---

## 4. 安保模块 (Security)

### 4.1 预警处理
- **获取实时预警**: `GET /security/alerts`
- **拦截车辆**: `POST /security/alerts/{id}/intercept`
- **标记误报**: `POST /security/alerts/{id}/false-alarm`
- **加入黑名单**: `POST /security/blacklist` (同 3.2)

### 4.2 记录查询
- **搜索通行记录**: `GET /security/records?keyword={string}&type={string}`

### 4.3 出入口控制
- **远程开闸**: `POST /security/gates/{id}/open`
- **锁定道闸**: `POST /security/gates/{id}/lock`
- **系统复位**: `POST /security/system/reset`

---

## 5. 教职工模块 (Faculty)

### 5.1 访客邀请
- **提交邀请**: `POST /faculty/visitor-invitation`
  - **Body**: `{ "name": "访客姓名", "plate": "车牌号", "date": "YYYY-MM-DD" }`

### 5.2 车辆绑定申请
- **提交申请**: `POST /faculty/vehicle-application`
  - **Body**: `{ "plate": "车牌号", "type": "车辆类型" }`

### 5.3 个人设置
- **更新信息**: `PUT /faculty/settings`
  - **Body**: `{ "name": "姓名", "phone": "手机号", "department": "部门" }`

### 5.4 停车预约
- **预约/取消车位**: `POST /faculty/parking/reserve`
  - **Body**: `{ "zone": "区域名称", "action": "reserve|cancel" }`

---

## 6. 访客模块 (Visitor)

### 6.1 访客入校申请
- **提交申请**: `POST /visitor/apply`
  - **Body**: 
    ```json
    {
      "plate": "车牌号",
      "name": "姓名",
      "phone": "手机号",
      "visitDate": "YYYY-MM-DD",
      "reason": "访问事由"
    }
    ```

### 6.2 申请状态查询
- **获取状态**: `GET /visitor/status?phone={phone}&plate={plate}`
- **Response**:
  ```json
  {
    "status": "pending|approved|rejected",
    "timeline": [
      { "title": "提交申请", "time": "...", "done": true },
      { "title": "部门审核", "time": "...", "done": false }
    ]
  }
  ```

---

## 7. 数据结构说明 (DTOs)

### 7.1 车牌号格式
前端已做正则校验，后端也应校验：
`/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/`

### 7.2 手机号格式
`^1[3-9]\d{9}$`

### 7.3 日期格式
统一使用 `YYYY-MM-DD` 或 ISO 8601 字符串。

---

## 8. 总结
后端开发时请确保接口路径与上述一致，并处理好跨域（CORS）问题。前端已在 `src/lib/api.ts` 中封装了统一的请求逻辑，只需后端提供对应的 RESTful 接口即可。

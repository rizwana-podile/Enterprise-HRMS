# Enterprise HRMS — Setup & Installation Guide

## 1. System Requirements

Ensure the host development system meets the following specifications:
- **Operating System**: Windows 10/11, macOS 12+, or Ubuntu 20.04+ LTS.
- **Node.js**: v18.0.0 or higher.
- **Package Manager**: npm v9.0.0+.
- **Database**: MongoDB v6.0 or v7.0 running on `127.0.0.1:27017`.

## 2. Installation Steps

### Step 1: Clone Repository
```bash
git clone <repository-url> enterprise-hrms
cd enterprise-hrms
```

### Step 2: Install Workspace Dependencies
```bash
npm install
```

### Step 3: Environment Setup
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### Step 4: Seed Database
```bash
npm run seed --workspace=backend
```

### Step 5: Start Development Servers
```bash
npm run dev
```

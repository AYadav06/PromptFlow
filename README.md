# PromptFlow ⚡

PromptFlow is a modern, full-stack visual workflow automation builder designed for AI prompts and task orchestration. It enables users to visually connect triggers and actions, manage AI execution flows, and automate prompt chains through an intuitive node-based canvas interface.

---

## 🚀 Features

- **Visual Workflow Builder**: Interactive drag-and-drop node graph powered by `@xyflow/react` (React Flow) for creating custom prompt pipelines.
- **Triggers & Actions Engine**: Configure custom triggers (webhooks, schedules, events) and actions (AI completion, transformations, API calls).
- **User Dashboard**: Manage workflows, track execution history, and inspect execution details.
- **Authentication System**: Secure JWT-based user authentication and protected routing.
- **Monorepo Architecture**: High-performance workspace structure powered by Turborepo and pnpm.

---

## 🛠️ Tech Stack

### **Frontend (`apps/web`)**
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Workflow Graph**: [@xyflow/react](https://reactflow.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)

### **Backend (`apps/api`)**
- **Framework**: [Express v5](https://expressjs.com/) (TypeScript)
- **Database ORM**: [Mongoose](https://mongoosejs.com/)
- **Authentication**: JWT (`jsonwebtoken`) & `bcryptjs`
- **Runner**: `tsx` (watch mode in dev)

### **Shared Packages (`packages/`)**
- `@repo/db`: Shared Mongoose models & database layer.
- `@repo/ui`: Shared React UI component library.
- `@repo/typescript-config`: Shared TypeScript configuration files.
- `@repo/eslint-config`: Standardized ESLint rule sets.

---

## 📁 Repository Structure

```
promptFlow/
├── apps/
│   ├── api/          # Express API server (Authentication, Workflows, Execution APIs)
│   └── web/          # React 19 visual workflow builder frontend app
├── packages/
│   ├── db/           # Shared Mongoose database models & connection handler
│   ├── ui/           # Shared UI component library
│   ├── eslint-config/# Centralized ESLint configurations
│   └── typescript-config/# Shared tsconfig presets
├── package.json      # Root package manifest
├── pnpm-workspace.yaml # pnpm monorepo workspace definition
└── turbo.json        # Turborepo task pipeline configuration
```

---

## 🏁 Getting Started

### **Prerequisites**
Ensure you have the following installed on your machine:
- **Node.js**: `>= 18.0.0`
- **pnpm**: `>= 9.0.0`
- **MongoDB**: Local MongoDB instance or MongoDB Atlas connection string

### **1. Clone the repository**
```bash
git clone <repository-url>
cd promptFlow
```

### **2. Install dependencies**
```bash
pnpm install
```

### **3. Environment Setup**
Create a `.env` file inside `apps/api/` (or copy from `.env` template):

```env
PORT=3000
MONGO_URL=mongodb://localhost:27017/promptflow
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
```

### **4. Start Development Servers**
Run both the frontend and backend simultaneously using Turborepo:

```bash
pnpm dev
```

- **Frontend Application**: `http://localhost:5173` (or port specified by Vite)
- **Backend API Server**: `http://localhost:3000`

---

## 📜 Available Scripts

Run commands from the root directory using `pnpm`:

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts all applications in development mode with hot-reloading |
| `pnpm build` | Builds all packages and applications for production |
| `pnpm lint` | Runs ESLint across all projects |
| `pnpm format` | Formats code files using Prettier |
| `pnpm check-types` | Performs TypeScript type checking across the monorepo |

### **Filter by Specific Workspace**
To target a specific application or package using Turborepo filters:

```bash
# Run web frontend only
pnpm exec turbo dev --filter=web

# Run backend API only
pnpm exec turbo dev --filter=api

# Build database package only
pnpm exec turbo build --filter=@repo/db
```

---

## 🤝 Contributing

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

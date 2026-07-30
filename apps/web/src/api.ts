const API_BASE = "http://localhost:3000/api/v1";

// Helper to get auth headers
function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem("promptflow_token");
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

// Auth API
export async function authSignup(data: { name: string; email: string; password: string }) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Signup failed");
  return json;
}

export async function authSignin(data: { email: string; password: string }) {
  const res = await fetch(`${API_BASE}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Sign in failed");
  return json;
}

export async function authGetMe() {
  const res = await fetch(`${API_BASE}/auth/me`, {
    headers: getAuthHeaders(),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Auth check failed");
  return json;
}

export interface WorkflowSavePayload {
  id?: string;
  title?: string;
  description?: string;
  nodes: any[];
  edges: any[];
}

export interface ExecutionResponse {
  success: boolean;
  message?: string;
  execution?: {
    _id: string;
    workflowId: string;
    triggerType: string;
    status: "success" | "failed" | "running";
    nodeExecutions: Array<{
      nodeId: string;
      nodeTitle?: string;
      nodeType: string;
      status: "success" | "failed" | "skipped";
      output?: any;
      error?: string;
      durationMs?: number;
      executedAt?: string;
    }>;
    startedAt: string;
    completedAt?: string;
  };
}

export async function saveWorkflow(payload: WorkflowSavePayload) {
  const url = payload.id ? `${API_BASE}/workflows/${payload.id}` : `${API_BASE}/workflows`;
  const method = payload.id ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Failed to save workflow (${res.statusText})`);
  }

  return res.json();
}

export async function executeWorkflow(params: {
  id?: string;
  nodes?: any[];
  edges?: any[];
  payload?: any;
}): Promise<ExecutionResponse> {
  const url = params.id ? `${API_BASE}/workflows/${params.id}/execute` : `${API_BASE}/workflows/execute`;

  const res = await fetch(url, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    throw new Error(`Execution failed (${res.statusText})`);
  }

  return res.json();
}

export async function fetchWorkflows() {
  const res = await fetch(`${API_BASE}/workflows`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error("Failed to fetch workflows");
  return res.json();
}

export async function fetchWorkflowLogs(workflowId: string) {
  const res = await fetch(`${API_BASE}/workflows/${workflowId}/logs`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error("Failed to fetch workflow logs");
  return res.json();
}

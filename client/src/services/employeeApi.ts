import type { Employee } from "../domain/Employee";

const employeesUrl = "http://localhost:5234/api/employees";

export type EmployeeInput = Omit<Employee, "id">;

interface ApiProblem {
  title?: string;
  detail?: string;
  errors?: Record<string, string[]>;
}

async function getErrorMessage(response: Response): Promise<string> {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("json")) {
    const problem = (await response.json()) as ApiProblem;
    const validationErrors = problem.errors
      ? Object.values(problem.errors).flat().join(" ")
      : "";

    return (
      validationErrors ||
      problem.detail ||
      problem.title ||
      `Request failed (${response.status}).`
    );
  }

  return (await response.text()) || `Request failed (${response.status}).`;
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      ...(options?.body ? { "Content-Type": "application/json" } : {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  return (await response.json()) as T;
}

export function getEmployees(): Promise<Employee[]> {
  return request<Employee[]>(employeesUrl);
}

export function createEmployee(input: EmployeeInput): Promise<Employee> {
  return request<Employee>(employeesUrl, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function updateEmployee(
  id: number,
  input: EmployeeInput,
): Promise<Employee> {
  return request<Employee>(`${employeesUrl}/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export async function deleteEmployee(id: number): Promise<void> {
  const response = await fetch(`${employeesUrl}/${id}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }
}

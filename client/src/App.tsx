import React, { useEffect, useMemo, useState } from "react";
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from "./services/employeeApi";
import type { Employee } from "./domain/Employee";
import EmployeeCard from "./components/EmployeeCard";

type EmployeeForm = {
  name: string;
  department: string;
  salary: string;
  isActive: boolean;
};

type StatusFilter = "all" | "active" | "inactive";

const emptyForm: EmployeeForm = {
  name: "",
  department: "",
  salary: "",
  isActive: true,
};

const App = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState<EmployeeForm>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let isCurrent = true;

    getEmployees()
      .then((data) => {
        if (isCurrent) {
          setEmployees(data);
        }
      })
      .catch((requestError: unknown) => {
        if (isCurrent) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Unable to load employees from the API.",
          );
        }
      })
      .finally(() => {
        if (isCurrent) {
          setLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const visibleEmployees = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesStatus =
        filter === "all" ||
        (filter === "active" && employee.isActive) ||
        (filter === "inactive" && !employee.isActive);
      const matchesSearch =
        !normalizedSearch ||
        employee.name.toLowerCase().includes(normalizedSearch) ||
        employee.department.toLowerCase().includes(normalizedSearch);

      return matchesStatus && matchesSearch;
    });
  }, [employees, filter, search]);

  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingId(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setWorking(true);
    setError("");
    setNotice("");

    const input = {
      name: form.name.trim(),
      department: form.department.trim(),
      salary: Number(form.salary),
      isActive: form.isActive,
    };

    try {
      if (editingId === null) {
        const created = await createEmployee(input);
        setEmployees((current) => [...current, created]);
        setNotice("Employee added.");
      } else {
        const updated = await updateEmployee(editingId, input);
        setEmployees((current) =>
          current.map((employee) =>
            employee.id === updated.id ? updated : employee,
          ),
        );
        setNotice("Employee updated.");
      }

      resetForm();
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The employee could not be saved.",
      );
    } finally {
      setWorking(false);
    }
  };

  const handleEdit = (employee: Employee) => {
    setEditingId(employee.id);
    setForm({
      name: employee.name,
      department: employee.department,
      salary: String(employee.salary),
      isActive: employee.isActive,
    });
    setError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStatusChange = async (employee: Employee) => {
    setWorking(true);
    setError("");
    setNotice("");

    try {
      const updated = await updateEmployee(employee.id, {
        name: employee.name,
        department: employee.department,
        salary: employee.salary,
        isActive: !employee.isActive,
      });
      setEmployees((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
      setNotice(
        updated.isActive
          ? `${updated.name} was reactivated.`
          : `${updated.name} was marked inactive.`,
      );
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The employee status could not be updated.",
      );
    } finally {
      setWorking(false);
    }
  };

  const handleDelete = async (employee: Employee) => {
    if (!window.confirm(`Permanently remove ${employee.name}?`)) {
      return;
    }

    setWorking(true);
    setError("");
    setNotice("");

    try {
      await deleteEmployee(employee.id);
      setEmployees((current) =>
        current.filter((item) => item.id !== employee.id),
      );
      setNotice(`${employee.name} was removed.`);
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The employee could not be removed.",
      );
    } finally {
      setWorking(false);
    }
  };

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS</p>
          <h1>Employee directory</h1>
          <p className="subtitle">
            Manage your company team, departments, and employment status.
          </p>
        </div>
        <div className="summary" aria-label="Employee totals">
          <span>
            <strong>{employees.length}</strong> total
          </span>
          <span>
            <strong>{employees.filter((employee) => employee.isActive).length}</strong>{" "}
            active
          </span>
        </div>
      </header>

      {error && (
        <div className="message message-error" role="alert">
          <strong>Request failed.</strong> {error}
        </div>
      )}
      {notice && (
        <div className="message message-success" role="status">
          {notice}
        </div>
      )}

      <section className="panel form-panel" aria-labelledby="form-title">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">{editingId === null ? "NEW RECORD" : "EDIT RECORD"}</p>
            <h2 id="form-title">
              {editingId === null ? "Add an employee" : "Update employee"}
            </h2>
          </div>
          {editingId !== null && (
            <button
              className="button button-quiet"
              type="button"
              onClick={resetForm}
              disabled={working}
            >
              Cancel edit
            </button>
          )}
        </div>

        <form className="employee-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
            />
          </label>
          <label>
            Department
            <input
              name="department"
              required
              minLength={2}
              maxLength={80}
              value={form.department}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  department: event.target.value,
                }))
              }
            />
          </label>
          <label>
            Annual salary (INR)
            <input
              name="salary"
              type="number"
              min="0.01"
              max="1000000000"
              step="0.01"
              required
              value={form.salary}
              onChange={(event) =>
                setForm((current) => ({ ...current, salary: event.target.value }))
              }
            />
          </label>
          <label className="checkbox-field">
            <input
              name="isActive"
              type="checkbox"
              checked={form.isActive}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  isActive: event.target.checked,
                }))
              }
            />
            Currently employed
          </label>
          <div className="form-actions">
            <button className="button button-primary" type="submit" disabled={working}>
              {working
                ? "Saving..."
                : editingId === null
                  ? "Add employee"
                  : "Save changes"}
            </button>
          </div>
        </form>
      </section>

      <section className="directory" aria-labelledby="directory-title">
        <div className="directory-heading">
          <div>
            <p className="eyebrow">COMPANY</p>
            <h2 id="directory-title">Employees</h2>
          </div>
          <div className="directory-controls">
            <label className="search-field">
              <span className="visually-hidden">Search employees</span>
              <input
                type="search"
                placeholder="Search name or department"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label>
              <span className="visually-hidden">Filter by employment status</span>
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value as StatusFilter)}
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </label>
          </div>
        </div>

        {loading ? (
          <p className="empty-state" role="status">Loading employees from API...</p>
        ) : visibleEmployees.length === 0 ? (
          <p className="empty-state">
            {employees.length === 0
              ? "No employees returned by the API yet."
              : "No employees match your search."}
          </p>
        ) : (
          <div className="employee-grid">
            {visibleEmployees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                employee={employee}
                disabled={working}
                onEdit={handleEdit}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default App;
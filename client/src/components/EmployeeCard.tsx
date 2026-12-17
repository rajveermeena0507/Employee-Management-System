import React from "react";
import type { Employee } from "../domain/Employee";

interface EmployeeCardProps {
  employee: Employee;
  disabled: boolean;
  onEdit: (employee: Employee) => void;
  onStatusChange: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

const EmployeeCard = ({
  employee,
  disabled,
  onEdit,
  onStatusChange,
  onDelete,
}: EmployeeCardProps) => {
  return (
    <article className="employee-card">
      <div className="employee-card-top">
        <div className="avatar" aria-hidden="true">
          {employee.name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase()}
        </div>
        <span
          className={`status-badge ${employee.isActive ? "status-active" : "status-inactive"}`}
        >
          <span className="status-dot" aria-hidden="true" />
          {employee.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="employee-info">
        <h3>{employee.name}</h3>
        <p className="employee-department">{employee.department}</p>
      </div>

      <dl className="employee-details">
        <div>
          <dt>Employee ID</dt>
          <dd>#{employee.id}</dd>
        </div>
        <div>
          <dt>Annual salary</dt>
          <dd>
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(employee.salary)}
          </dd>
        </div>
      </dl>

      <div className="employee-actions">
        <button
          className="button button-secondary"
          type="button"
          onClick={() => onEdit(employee)}
          disabled={disabled}
        >
          Edit
        </button>
        <button
          className="button button-quiet"
          type="button"
          onClick={() => onStatusChange(employee)}
          disabled={disabled}
        >
          {employee.isActive ? "Mark as left" : "Reactivate"}
        </button>
        <button
          className="button button-danger"
          type="button"
          onClick={() => onDelete(employee)}
          disabled={disabled}
        >
          Remove
        </button>
      </div>
    </article>
  );
};

export default EmployeeCard;
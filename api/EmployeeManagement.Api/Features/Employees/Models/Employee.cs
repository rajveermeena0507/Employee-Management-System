namespace EmployeeManagement.Api.Features.Employees.Models;

public sealed record Employee(
    int Id,
    string Name,
    string Department,
    decimal Salary,
    bool IsActive);

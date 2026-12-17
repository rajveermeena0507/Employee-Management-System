using EmployeeManagement.Api.Features.Employees.Models;

namespace EmployeeManagement.Api.Features.Employees.Services;

public interface IEmployeeService
{
    IReadOnlyList<Employee> GetAll();

    Employee? GetById(int id);

    Employee Create(EmployeeRequest request);

    Employee? Update(int id, EmployeeRequest request);

    bool Delete(int id);
}

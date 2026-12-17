using EmployeeManagement.Api.Features.Employees.Models;

namespace EmployeeManagement.Api.Features.Employees.Repositories;

public interface IEmployeeRepository
{
    IReadOnlyList<Employee> GetAll();

    Employee? GetById(int id);

    Employee Add(Employee employee);

    bool Update(Employee employee);

    bool Delete(int id);
}

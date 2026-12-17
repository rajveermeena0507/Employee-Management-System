using EmployeeManagement.Api.Features.Employees.Models;
using EmployeeManagement.Api.Features.Employees.Repositories;

namespace EmployeeManagement.Api.Features.Employees.Services;

public sealed class EmployeeService : IEmployeeService
{
    private readonly IEmployeeRepository _repository;

    public EmployeeService(IEmployeeRepository repository)
    {
        _repository = repository;
    }

    public IReadOnlyList<Employee> GetAll() => _repository.GetAll();

    public Employee? GetById(int id) => _repository.GetById(id);

    public Employee Create(EmployeeRequest request)
    {
        var employee = new Employee(
            0,
            request.Name.Trim(),
            request.Department.Trim(),
            request.Salary,
            request.IsActive);

        return _repository.Add(employee);
    }

    public Employee? Update(int id, EmployeeRequest request)
    {
        var employee = new Employee(
            id,
            request.Name.Trim(),
            request.Department.Trim(),
            request.Salary,
            request.IsActive);

        return _repository.Update(employee) ? employee : null;
    }

    public bool Delete(int id) => _repository.Delete(id);
}

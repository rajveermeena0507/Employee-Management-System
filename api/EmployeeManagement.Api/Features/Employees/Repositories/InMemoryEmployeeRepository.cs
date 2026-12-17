using EmployeeManagement.Api.Features.Employees.Models;

namespace EmployeeManagement.Api.Features.Employees.Repositories;

public sealed class InMemoryEmployeeRepository : IEmployeeRepository
{
    private readonly object _sync = new();
    private readonly Dictionary<int, Employee> _employees = new()
    {
        [1001] = new(1001, "Maya Patel", "Engineering", 128000m, true),
        [1002] = new(1002, "Arjun Mehta", "Human Resources", 78000m, true),
        [1003] = new(1003, "Sara Khan", "Finance", 96000m, true),
        [1004] = new(1004, "Dev Shah", "Operations", 72000m, false),
        [1005] = new(1005, "Nisha Rao", "Marketing", 84000m, true)
    };
    private int _nextId = 1006;

    public IReadOnlyList<Employee> GetAll()
    {
        lock (_sync)
        {
            return _employees.Values
                .OrderBy(employee => employee.Id)
                .ToArray();
        }
    }

    public Employee? GetById(int id)
    {
        lock (_sync)
        {
            return _employees.GetValueOrDefault(id);
        }
    }

    public Employee Add(Employee employee)
    {
        lock (_sync)
        {
            var createdEmployee = employee with { Id = _nextId++ };
            _employees.Add(createdEmployee.Id, createdEmployee);
            return createdEmployee;
        }
    }

    public bool Update(Employee employee)
    {
        lock (_sync)
        {
            if (!_employees.ContainsKey(employee.Id))
            {
                return false;
            }

            _employees[employee.Id] = employee;
            return true;
        }
    }

    public bool Delete(int id)
    {
        lock (_sync)
        {
            return _employees.Remove(id);
        }
    }
}

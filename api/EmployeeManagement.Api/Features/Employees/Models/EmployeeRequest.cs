using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.Api.Features.Employees.Models;

public sealed class EmployeeRequest
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string Name { get; init; } = string.Empty;

    [Required]
    [StringLength(80, MinimumLength = 2)]
    public string Department { get; init; } = string.Empty;

    [Range(typeof(decimal), "0.01", "1000000000")]
    public decimal Salary { get; init; }

    public bool IsActive { get; init; } = true;
}

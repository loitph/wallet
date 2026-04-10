namespace wallet.Models;

public record Transaction(string Type, decimal Amount, DateTime CreatedAt);
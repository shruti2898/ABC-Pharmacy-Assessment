using PharmacyPortal.Models;
using System.Text.Json;

namespace PharmacyPortal.Repositories
{
    public interface IMedicinesRepository
    {
        Task<List<Medicine>> GetAllMedicinesAsync();
        Task<int> AddMedicineAsync(MedicineRequest medicine);
        Task<bool?> DeleteMedicineAsync(int id);
        Task<Medicine?> UpdateMedicineAsync(MedicineRequest medicine);
    }

    public class MedicinesRepository : IMedicinesRepository
    {
        private readonly string _filePath;
        private static readonly JsonSerializerOptions _jsonOptions = new JsonSerializerOptions
        {
            WriteIndented = true,
            PropertyNameCaseInsensitive = true
        };

        public MedicinesRepository(IWebHostEnvironment environment)
        {
            _filePath = Path.Combine(environment.ContentRootPath, "Data", "medicines.json");
        }

        public async Task<List<Medicine>> GetAllMedicinesAsync()
        {
            if(!File.Exists(_filePath)) return new List<Medicine>();

            var json = await File.ReadAllTextAsync(_filePath);

            if(string.IsNullOrEmpty(json)) return new List<Medicine>();

            var result = JsonSerializer.Deserialize<List<Medicine>>(json, _jsonOptions) ?? new List<Medicine>();

            return result;
        }

        public async Task<int> AddMedicineAsync(MedicineRequest medicine)
        {
            var medicines = await GetAllMedicinesAsync();

            var id = medicines.Count == 0 ? 1 : medicines.Max(m => m.Id) + 1;
            var newMedicine = new Medicine
            {
                Id = id,
                Name = medicine.Name,
                Notes = medicine.Notes,
                Brand = medicine.Brand,
                Quantity = medicine.Quantity,
                Price = medicine.Price,
                ExpiryDate = medicine.ExpiryDate,
            };


            medicines.Add(newMedicine);

            await WriteToFileAsync(medicines);

            return id;
        }

        public async Task<bool?> DeleteMedicineAsync(int id)
        {
            var medicines = await GetAllMedicinesAsync();

            var medicine = medicines.FirstOrDefault(m => m.Id == id);
            if(medicine == null) return null;

            medicines.Remove(medicine);

            await WriteToFileAsync(medicines);

            return true;
        }

        public async Task<Medicine?> UpdateMedicineAsync(MedicineRequest medicine)
        {
            var medicines = await GetAllMedicinesAsync();

            var existingMedicine = medicines.FirstOrDefault(m => m.Id == medicine.Id);
            if (medicine == null) return null;

            existingMedicine.Name = medicine.Name;
            existingMedicine.Notes = medicine.Notes;
            existingMedicine.Brand = medicine.Brand;
            existingMedicine.ExpiryDate = medicine.ExpiryDate;
            existingMedicine.Quantity = medicine.Quantity;
            existingMedicine.Price = medicine.Price;

            await WriteToFileAsync(medicines);

            return existingMedicine;
        }

        private async Task WriteToFileAsync(List<Medicine> medicines)
        {
            var directory = Path.GetDirectoryName(_filePath);

            if (!Directory.Exists(directory))
                Directory.CreateDirectory(directory!);

            var json = JsonSerializer.Serialize(medicines, _jsonOptions);

            await File.WriteAllTextAsync(_filePath, json);
        }
    }
}

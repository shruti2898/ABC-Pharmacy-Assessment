using PharmacyPortal.Models;
using PharmacyPortal.Repositories;

namespace PharmacyPortal.Services
{
    public interface IMedicinesService
    {
        Task<MedicinesResult> GetAllMedicinesAsync(int pageIndex, int pageSize, string keyword);
        Task<Medicine> GetMedicineAsync(int id);
        Task<int> AddMedicineAsync(MedicineRequest medicine);
        Task<bool?> DeleteMedicineAsync(int id);
        Task<Medicine?> UpdateMedicineAsync(MedicineRequest medicine);
    }
    public class MedicinesService(IMedicinesRepository _repository) : IMedicinesService
    {
        private const int PageIndex = 1;
        private const int PageSize = 10;

        public async Task<MedicinesResult> GetAllMedicinesAsync(int pageIndex, int pageSize, string keyword)
        {
            var result = new MedicinesResult { Medicines = [] };

            pageIndex = pageIndex <= 0 ? PageIndex : pageIndex;
            pageSize = pageSize <= 0 ? PageSize : pageSize;

            var medicines = await _repository.GetAllMedicinesAsync();
            if(medicines.Count != 0)
            {
                var query = medicines.AsQueryable();
                if (!string.IsNullOrWhiteSpace(keyword)) { 
                   query = query.Where(x=> x.Name.Contains(keyword));
                }

                result.Total = query.Count();

                result.Medicines = query.OrderBy(m => m.Name).Skip((pageIndex - 1) * PageSize).Take(pageSize).ToList();
            }

            return result;
        }

        public async Task<Medicine> GetMedicineAsync(int id)
        {
            var medicines = await _repository.GetAllMedicinesAsync();

            return medicines.FirstOrDefault(m => m.Id == id);
        }

        public async Task<int> AddMedicineAsync(MedicineRequest medicine)
        {
            return await _repository.AddMedicineAsync(medicine);
        }

        public async Task<bool?> DeleteMedicineAsync(int id)
        {
            return await _repository.DeleteMedicineAsync(id);
        }

        public async Task<Medicine?> UpdateMedicineAsync(MedicineRequest medicine)
        {
            return await _repository.UpdateMedicineAsync(medicine);
        }
    }
}

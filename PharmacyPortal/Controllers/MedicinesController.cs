using Microsoft.AspNetCore.Mvc;
using PharmacyPortal.Models;
using PharmacyPortal.Services;

namespace PharmacyPortal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MedicinesController(IMedicinesService _service) : ControllerBase
    {

        [HttpGet]
        public async Task<IActionResult> GetAllMedicinesAsync([FromQuery] int pageIndex,  [FromQuery] int pageSize, [FromQuery] string searchText = "")
        {
            var keyword = string.IsNullOrEmpty(searchText) ? "" : Uri.UnescapeDataString(searchText);
            var result = await _service.GetAllMedicinesAsync(pageIndex, pageSize, keyword);
            return Ok(result);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetMedicineDetailsAsync(int id)
        {
            if(!ModelState.IsValid) return BadRequest(ModelState);

            var result = await _service.GetMedicineAsync(id);

            if(result == null) return NotFound();

            return Ok(result);
        }

        [HttpPost("add")]
        public async Task<IActionResult> AddMedicineAsync(MedicineRequest medicine)
        {
            var result = await _service.AddMedicineAsync(medicine);

            if (result <= 0) return BadRequest();

            return Ok(result);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteMedicineAsync(int id)
        {
            var result = await _service.DeleteMedicineAsync(id);

            if (result == null) return NotFound();

            return NoContent();
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateMedicineAsync(int id, [FromBody] MedicineRequest medicine)
        {
            if(medicine.Id != id) return BadRequest();

            if(!ModelState.IsValid) return BadRequest();

            var result = await _service.UpdateMedicineAsync(medicine);

            if (result == null) return NotFound();

            return Ok(result);
        }
    }
}

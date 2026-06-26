using Interview005.Services;
using Microsoft.AspNetCore.Mvc;

namespace Interview005.Controllers
{
    [ApiController]
    [Route("api/queue")]
    public class QueueController : ControllerBase
    {
        private readonly IQueueService _queueService;

        public QueueController(IQueueService queueService)
        {
            _queueService = queueService;
        }

        [HttpGet("current")]
        public async Task<IActionResult> GetCurrent()
        {
            var result = await _queueService.GetCurrentAsync();
            return Ok(result);
        }

        [HttpPost("take")]
        public async Task<IActionResult> Take()
        {
            var result = await _queueService.TakeNextAsync();
            return Ok(result);
        }

        [HttpPost("reset")]
        public async Task<IActionResult> Reset()
        {
            var result = await _queueService.ResetAsync();
            return Ok(result);
        }
    }
}

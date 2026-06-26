using Interview005.Dtos;

namespace Interview005.Services
{
    public interface IQueueService
    {
        Task<QueueResultDto> GetCurrentAsync();
        Task<QueueResultDto> TakeNextAsync();
        Task<QueueResultDto> ResetAsync();
    }
}

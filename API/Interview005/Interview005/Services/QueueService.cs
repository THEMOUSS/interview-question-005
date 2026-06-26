using Interview005.Data;
using Interview005.Dtos;
using Microsoft.EntityFrameworkCore;

namespace Interview005.Services
{
    public class QueueService : IQueueService
    {
        private readonly AppDbContext _db;

        private static readonly SemaphoreSlim _lock = new SemaphoreSlim(1, 1);

        public QueueService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<QueueResultDto> GetCurrentAsync()
        {
            var state = await _db.QueueStates.AsNoTracking().FirstAsync(x => x.Id == 1);
            return Map(state.CurrentLetter, state.CurrentNumber, state.LastIssuedAt);
        }

        public async Task<QueueResultDto> TakeNextAsync()
        {
            await _lock.WaitAsync();
            try
            {
                using var transaction = await _db.Database.BeginTransactionAsync();

                var state = await _db.QueueStates.FirstAsync(x => x.Id == 1);

                char letter = state.CurrentLetter;
                int number = state.CurrentNumber;

                number++;
                if (number > 9)
                {
                    number = 0;
                    letter = letter == 'Z' ? 'A' : (char)(letter + 1);
                }

                state.CurrentLetter = letter;
                state.CurrentNumber = number;
                state.LastIssuedAt = DateTime.Now;

                await _db.SaveChangesAsync();
                await transaction.CommitAsync();

                return Map(letter, number, state.LastIssuedAt);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"ERROR: {ex.GetType().Name} - {ex.Message}");
                throw;
            }
            finally
            {
                _lock.Release();
            }
        }

        public async Task<QueueResultDto> ResetAsync()
        {
            await _lock.WaitAsync();
            try
            {
                using var transaction = await _db.Database.BeginTransactionAsync();

                var state = await _db.QueueStates.FirstAsync(x => x.Id == 1);

                state.CurrentLetter = 'A';
                state.CurrentNumber = 0;
                state.LastIssuedAt = null;

                await _db.SaveChangesAsync();
                await transaction.CommitAsync();

                return Map('A', 0, null);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"ERROR: {ex.GetType().Name} - {ex.Message}");
                throw;
            }
            finally
            {
                _lock.Release();
            }
        }

        private static QueueResultDto Map(char letter, int number, DateTime? issuedAt) =>
            new QueueResultDto { QueueNumber = $"{letter}{number}", IssuedAt = issuedAt };
    }
}

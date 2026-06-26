namespace Interview005.Models
{
    public class QueueState
    {
        public int Id { get; set; }
        public char CurrentLetter { get; set; }
        public int CurrentNumber { get; set; }
        public DateTime? LastIssuedAt { get; set; }
    }
}

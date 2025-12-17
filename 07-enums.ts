{
  enum SeatChoice {
    First = 1,
    Second,
    Third,
    Fourth,
  }

  let SelectSeat_1 = SeatChoice.Fourth;
  let SelectSeat_2 = SeatChoice.First;
}

{

    // use const for not generating to much js code...
  const enum Seat_Choice {
    First,
    Second,
    Third,
    Fourth,
  }
  let SelectSeat_1 = Seat_Choice.Fourth;
}

package com.parking;

public class ExitGate {
    private ParkingLot parkingLot;
    private Payment payment;

    public ExitGate(ParkingLot parkingLot, Payment payment) {
        this.parkingLot = parkingLot;
        this.payment = payment;
    }

    public void processExit(Ticket ticket) {
        double fee = payment.calculateFee(ticket);
        if (payment.processPayment(fee)) {
            ticket.getSpot().removeVehicle();
            System.out.println("Vehicle " + ticket.getVehicle().getLicensePlate() + " exited. Fee: $" + fee);
        } else {
            System.out.println("Payment failed.");
        }
    }
}
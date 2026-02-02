package com.parking;

public class EntryGate {
    private ParkingLot parkingLot;

    public EntryGate(ParkingLot parkingLot) {
        this.parkingLot = parkingLot;
    }

    public Ticket generateTicket(Vehicle vehicle) {
        ParkingSpot spot = parkingLot.findAvailableSpot(vehicle.getType());
        if (spot != null) {
            spot.parkVehicle(vehicle);
            String ticketId = "T" + System.currentTimeMillis();
            return new Ticket(ticketId, vehicle, spot);
        }
        return null; // No spot available
    }
}
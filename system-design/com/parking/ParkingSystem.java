package com.parking;

public class ParkingSystem {
    public static void main(String[] args) {
        // Create parking lot
        ParkingLot parkingLot = new ParkingLot("Main Parking");
        ParkingLot parkingLot2 = new ParkingLot("Secondary Parking");
        

        ParkingFloor floorA = new ParkingFloor(1);
        

        // Create floors
        ParkingFloor floor1 = new ParkingFloor(1);
        ParkingFloor floor2 = new ParkingFloor(2);

        // Add spots to floors
        for (int i = 1; i <= 10; i++) {
            floor1.addSpot(new ParkingSpot(i, VehicleType.CAR));
            floor2.addSpot(new ParkingSpot(i + 10, VehicleType.CAR));
        }
        // Add motorcycle spots
        for (int i = 21; i <= 25; i++) {
            floor1.addSpot(new ParkingSpot(i, VehicleType.MOTORCYCLE));
        }

        parkingLot.addFloor(floor1);
        parkingLot.addFloor(floor2);

        // Create gates
        EntryGate entryGate = new EntryGate(parkingLot);
        ExitGate exitGate = new ExitGate(parkingLot, new Payment());

        // Simulate vehicle entry
        Vehicle car = new Vehicle("ABC123", VehicleType.CAR);
        Ticket ticket = entryGate.generateTicket(car);
        if (ticket != null) {
            System.out.println("Ticket generated: " + ticket.getTicketId() + " for " + car.getLicensePlate());

            // Simulate exit after some time
            try {
                Thread.sleep(2000); // Wait 2 seconds
            } catch (InterruptedException e) {
                e.printStackTrace();
            }
            exitGate.processExit(ticket);
        } else {
            System.out.println("No spot available.");
        }
    }
}
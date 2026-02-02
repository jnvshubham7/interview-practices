# Parking Lot System Documentation

## Overview
This is a simple object-oriented design for a parking lot system implemented in Java. The system manages parking spots across multiple floors, handles vehicle entry and exit, generates tickets, and processes payments.

## Key Components

### Classes
- **Vehicle**: Represents a vehicle with a license plate and type (MOTORCYCLE, CAR, TRUCK).
- **VehicleType**: Enum defining vehicle types.
- **ParkingSpot**: Represents an individual parking spot with a number, type, and occupancy status.
- **ParkingFloor**: Manages a collection of parking spots on a floor.
- **ParkingLot**: The main entity containing multiple floors and methods to find available spots.
- **Ticket**: Generated upon entry, contains ticket ID, vehicle, spot, and entry time.
- **EntryGate**: Handles vehicle entry by finding available spots and generating tickets.
- **ExitGate**: Handles vehicle exit by calculating fees and processing payments.
- **Payment**: Calculates parking fees based on duration and simulates payment processing.
- **ParkingSystem**: Main class demonstrating the system usage.

## Flow for Learning

### 1. System Initialization
- Create a `ParkingLot` instance.
- Create `ParkingFloor` instances and add them to the parking lot.
- Add `ParkingSpot` instances to each floor, specifying spot numbers and vehicle types.

### 2. Vehicle Entry
- A `Vehicle` arrives at the `EntryGate`.
- The `EntryGate` calls `ParkingLot.findAvailableSpot()` to locate a suitable spot based on vehicle type.
- If a spot is found:
  - The spot is marked as occupied by calling `ParkingSpot.parkVehicle()`.
  - A `Ticket` is generated with a unique ID, vehicle details, spot, and entry time.
- If no spot is available, entry is denied.

### 3. Vehicle Parking
- The vehicle parks in the assigned spot.

### 4. Vehicle Exit
- The vehicle approaches the `ExitGate` with the ticket.
- The `ExitGate` calls `Payment.calculateFee()` to compute the fee based on parking duration (hours parked).
- `Payment.processPayment()` simulates payment processing.
- If payment succeeds:
  - The spot is freed by calling `ParkingSpot.removeVehicle()`.
  - The vehicle exits.
- If payment fails, exit is denied.

### Example Flow
1. Parking lot setup: 2 floors, 10 car spots per floor, 5 motorcycle spots on floor 1.
2. Car "ABC123" enters.
3. EntryGate finds spot (e.g., spot 1 on floor 1).
4. Ticket "T123456789" generated.
5. After 2 hours, car exits.
6. ExitGate calculates fee: 2 hours * $10/hour = $20.
7. Payment processed successfully.
8. Spot freed, car exits.

## Learning Points
- **Object-Oriented Design**: Encapsulation, inheritance (enum), composition (ParkingLot contains Floors contains Spots).
- **Separation of Concerns**: Entry/Exit logic separated, Payment handling abstracted.
- **Scalability**: Easy to add more floors, spots, or vehicle types.
- **Thread Safety**: Not implemented; in real systems, concurrent access would need synchronization.
- **Extensions**: Could add reservations, handicapped spots, hourly rates per type, etc.

## Running the System
Compile and run `ParkingSystem.java` to see a simulation.

```bash
javac com/parking/*.java
java com.parking.ParkingSystem
```
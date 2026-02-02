package com.parking;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

public class Payment {
    private double ratePerHour = 10.0; // example rate

    public double calculateFee(Ticket ticket) {
        LocalDateTime exitTime = LocalDateTime.now();
        long hours = ChronoUnit.HOURS.between(ticket.getEntryTime(), exitTime);
        if (hours == 0) hours = 1; // minimum 1 hour
        return hours * ratePerHour;
    }

    public boolean processPayment(double amount) {
        // Simulate payment processing
        System.out.println("Processing payment of $" + amount);
        return true; // Assume success
    }
}
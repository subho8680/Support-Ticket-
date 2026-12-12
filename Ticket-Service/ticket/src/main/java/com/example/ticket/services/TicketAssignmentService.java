package com.example.ticket.services;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.example.ticket.entities.Ticket;
import com.example.ticket.enums.TicketStatus;
import com.example.ticket.repositories.TicketRepository;

@Service
public class TicketAssignmentService {
    private final TicketRepository ticketRepository;

    public TicketAssignmentService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    public Ticket assignTicketToAgent(Long TicketId, Long agentId) {
        Ticket ticket = ticketRepository.findById(TicketId).orElseThrow(() -> new RuntimeException("Ticket not found"));
        ticket.setAssignedAgentId(agentId);
        ticket.setStatus(TicketStatus.ASSIGNED);
        ticket.setUpdatedAt(LocalDateTime.now());
        return ticketRepository.save(ticket);
    }
}

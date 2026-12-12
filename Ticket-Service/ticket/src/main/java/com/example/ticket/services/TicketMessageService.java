package com.example.ticket.services;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.ticket.entities.Ticket;
import com.example.ticket.entities.TicketMessage;
import com.example.ticket.repositories.TicketMessageRepository;
import com.example.ticket.repositories.TicketRepository;

@Service
public class TicketMessageService {
    private final TicketMessageRepository ticketMessageRepository;
    private final TicketRepository ticketRepository;

    public TicketMessageService(TicketMessageRepository ticketMessageRepository, TicketRepository ticketRepository) {
        this.ticketMessageRepository = ticketMessageRepository;
        this.ticketRepository = ticketRepository;
    }

    @Transactional
    public TicketMessage sendMessageToTicket(Long ticketId, String message) {
        Long userId = (Long) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));
        LocalDateTime now = LocalDateTime.now();
        TicketMessage ticketMessage = new TicketMessage();
        ticketMessage.setTicketId(ticketId);
        ticketMessage.setMessage(message);
        ticketMessage.setSenderId(userId);
        ticketMessage.setCreatedAt(now);
        ticket.setUpdatedAt(now);
        ticketRepository.save(ticket);
        return ticketMessageRepository.save(ticketMessage);
    }

    public List<TicketMessage> getTicketMessages(Long ticketId) {
        return ticketMessageRepository.findByTicketIdOrderByCreatedAtAsc(ticketId);
    }
}

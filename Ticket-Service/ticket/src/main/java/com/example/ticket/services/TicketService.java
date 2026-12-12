package com.example.ticket.services;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.ticket.DTOs.CreateTicketRequest;
import com.example.ticket.DTOs.TicketResponse;
import com.example.ticket.entities.Category;
import com.example.ticket.entities.Ticket;
import com.example.ticket.enums.TicketStatus;
import com.example.ticket.repositories.CategoryRepository;
import com.example.ticket.repositories.TicketRepository;

@Service
public class TicketService {
        private final TicketRepository ticketRepository;
        private final CategoryRepository categoryRepository;

        public TicketService(TicketRepository ticketRepository, CategoryRepository categoryRepository) {
                this.ticketRepository = ticketRepository;
                this.categoryRepository = categoryRepository;
        }

        public TicketResponse createTicket(CreateTicketRequest request) {
                Long userId = (Long) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
                Category category = categoryRepository.findById(request.getCategoryId())
                                .orElseThrow(() -> new RuntimeException("Category not found"));
                Ticket ticket = Ticket.builder()
                                .title(request.getTitle())
                                .description(request.getDescription())
                                .category(category)
                                .priority(request.getPriority())
                                .status(TicketStatus.OPEN)
                                .createdBy(userId)
                                .createdAt(LocalDateTime.now())
                                .updatedAt(LocalDateTime.now())
                                .build();

                String ticketNumber = String.format(
                                "TKT-%d-%s",
                                LocalDate.now().getYear(),
                                UUID.randomUUID().toString().substring(0, 8).toUpperCase());

                ticket.setTicketNumber(ticketNumber);

                ticket = ticketRepository.save(ticket);

                return TicketResponse.builder()
                                .id(ticket.getId())
                                .ticketNumber(ticket.getTicketNumber())
                                .title(ticket.getTitle())
                                .description(ticket.getDescription())
                                .category(ticket.getCategory().getName())
                                .priority(ticket.getPriority().name())
                                .status(ticket.getStatus())
                                .createdBy(ticket.getCreatedBy())
                                .assignedAgentId(ticket.getAssignedAgentId())
                                .createdAt(ticket.getCreatedAt())
                                .updatedAt(ticket.getUpdatedAt())
                                .build();
        }

        // eta user er ticket gulo dekhabe
        public List<Ticket> getMyTickets() {
                Long userId = (Long) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
                return ticketRepository.findByCreatedBy(userId);
        }

        public List<Ticket> getAssignedTickets() {
                Long agentId = (Long) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
                return ticketRepository.findByAssignedAgentId(agentId);
        }

        public List<Ticket> getAllTickets() {
                return ticketRepository.findAll();
        }

        public Ticket getTicketById(Long ticketId) {
                return ticketRepository.findById(ticketId)
                                .orElseThrow(() -> new RuntimeException("Ticket not found"));
        }

        public Ticket updateTicketStatus(Long ticketId, TicketStatus status) {
                Ticket ticket = getTicketById(ticketId);
                ticket.setStatus(status);
                ticket.setUpdatedAt(LocalDateTime.now());
                return ticketRepository.save(ticket);
        }
}

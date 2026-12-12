package com.example.ticket.controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.example.ticket.DTOs.ApiResponse;
import com.example.ticket.DTOs.AssignTicketRequest;
import com.example.ticket.DTOs.CreateTicketRequest;
import com.example.ticket.DTOs.TicketMessageRequest;
import com.example.ticket.DTOs.TicketResponse;
import com.example.ticket.DTOs.UpdateTicketStatusRequest;
import com.example.ticket.entities.Ticket;
import com.example.ticket.entities.TicketMessage;
import com.example.ticket.repositories.TicketRepository;
import com.example.ticket.services.TicketAssignmentService;
import com.example.ticket.services.TicketMessageService;
import com.example.ticket.services.TicketService;

import jakarta.validation.Valid;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {
    private final TicketService ticketService;
    private final TicketAssignmentService ticketAssignmentService;
    private final TicketMessageService ticketMessageService;

    public TicketController(TicketService ticketService, TicketAssignmentService ticketAssignmentService,
            TicketMessageService ticketMessageService) {
        this.ticketService = ticketService;
        this.ticketAssignmentService = ticketAssignmentService;
        this.ticketMessageService = ticketMessageService;
    }

    @PostMapping("/createTicket")
    public ResponseEntity<ApiResponse<TicketResponse>> createTicket(@RequestBody CreateTicketRequest request) {
        TicketResponse createdTicket = ticketService.createTicket(request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Ticket created successfully", createdTicket));
    }

    @GetMapping("/myTickets")
    public ResponseEntity<ApiResponse<List<Ticket>>> getMyTickets() {
        List<Ticket> tickets = ticketService.getMyTickets();
        return ResponseEntity.ok(new ApiResponse<>(true, "Tickets retrieved successfully", tickets));
    }

    @PreAuthorize("hasRole('AGENT')")
    @GetMapping("/assignedTickets")
    public ResponseEntity<ApiResponse<List<Ticket>>> getAssignedTickets() {
        List<Ticket> tickets = ticketService.getAssignedTickets();
        return ResponseEntity.ok(new ApiResponse<>(true, "Assigned tickets retrieved successfully", tickets));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/getAllTickets")
    public ResponseEntity<ApiResponse<List<Ticket>>> getAllTickets() {
        List<Ticket> tickets = ticketService.getAllTickets();
        return ResponseEntity.ok(new ApiResponse<>(true, "All tickets retrieved successfully", tickets));
    }

    @GetMapping("/{ticketId}")
    public ResponseEntity<ApiResponse<Ticket>> getTicket(@PathVariable("ticketId") Long ticketId) {
        Ticket ticket = ticketService.getTicketById(ticketId);
        return ResponseEntity.ok(new ApiResponse<>(true, "Ticket retrieved successfully", ticket));
    }

    @GetMapping("/{ticketId}/messages")
    public ResponseEntity<ApiResponse<List<TicketMessage>>> getTicketMessages(@PathVariable("ticketId") Long ticketId) {
        List<TicketMessage> messages = ticketMessageService.getTicketMessages(ticketId);
        return ResponseEntity.ok(new ApiResponse<>(true, "Ticket messages retrieved successfully", messages));
    }

    @PreAuthorize("hasAnyRole('AGENT', 'ADMIN')")
    @PatchMapping("/{ticketId}/status")
    public ResponseEntity<ApiResponse<Ticket>> updateTicketStatus(
            @PathVariable("ticketId") Long ticketId,
            @Valid @RequestBody UpdateTicketStatusRequest request) {

        Ticket ticket = ticketService.updateTicketStatus(
                ticketId,
                request.getStatus());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Ticket status updated successfully", ticket));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{ticketId}/assign")
    public ResponseEntity<ApiResponse<Ticket>> assignTicketToAgent(@PathVariable("ticketId") Long ticketId,
            @RequestBody @Valid AssignTicketRequest request) {
        Ticket ticket = ticketAssignmentService.assignTicketToAgent(ticketId, request.getAgentId());
        return ResponseEntity.ok(new ApiResponse<>(true, "Ticket assigned to agent successfully", ticket));
    }

    @PostMapping("/{ticketId}/sendMessage")
    public ResponseEntity<ApiResponse<TicketMessage>> postMethodName(@PathVariable("ticketId") Long ticketId,
            @RequestBody TicketMessageRequest request) {
        TicketMessage ticketMessage = ticketMessageService.sendMessageToTicket(ticketId, request.getMessage());
        return ResponseEntity.ok(new ApiResponse<>(true, "Message sent successfully", ticketMessage));
    }

}

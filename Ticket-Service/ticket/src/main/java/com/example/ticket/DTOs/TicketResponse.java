
package com.example.ticket.DTOs;

import java.time.LocalDateTime;
import java.util.Locale.Category;

import com.example.ticket.enums.Priority;
import com.example.ticket.enums.TicketStatus;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TicketResponse {

    private Long id;
    private String ticketNumber;
    private String title;
    private String description;
    private String category;
    private String priority;
    private TicketStatus status;
    private Long createdBy;
    private Long assignedAgentId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

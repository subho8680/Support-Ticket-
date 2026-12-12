package com.example.ticket.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.ticket.entities.Category;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

}

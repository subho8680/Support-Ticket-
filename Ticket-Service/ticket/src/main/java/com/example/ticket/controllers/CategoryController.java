package com.example.ticket.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.ticket.DTOs.AddCategoryRequest;
import com.example.ticket.DTOs.ApiResponse;
import com.example.ticket.entities.Category;
import com.example.ticket.repositories.CategoryRepository;
import com.example.ticket.services.CategoryService;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryRepository categoryRepository;
    private final CategoryService categoryService;

    public CategoryController(CategoryRepository categoryRepository, CategoryService categoryService) {
        this.categoryRepository = categoryRepository;
        this.categoryService = categoryService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Category>>> getCategories() {
        return ResponseEntity
                .ok(new ApiResponse<>(true, "Categories retrieved successfully", categoryRepository.findAll()));
    }

    @PostMapping("/addCategory")
    public ResponseEntity<ApiResponse<Category>> addCategory(@RequestBody AddCategoryRequest request) {
        Category cat = categoryService.addCategory(request.getName());
        return ResponseEntity.ok(new ApiResponse<>(true, "Category added successfully", cat));
    }

}

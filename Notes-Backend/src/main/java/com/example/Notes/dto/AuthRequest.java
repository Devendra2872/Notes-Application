package com.example.Notes.dto;


import jakarta.validation.constraints.NotBlank;
public record AuthRequest(@NotBlank String username, @NotBlank String
password) {}
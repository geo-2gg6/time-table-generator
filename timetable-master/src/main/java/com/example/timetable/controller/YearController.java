package com.example.timetable.controller;

import com.example.timetable.model.Year;
import com.example.timetable.repository.YearRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/years")
public class YearController {
    
    private final YearRepository yearRepository;

    public YearController(YearRepository yearRepository) {
        this.yearRepository = yearRepository;
    }

    @GetMapping
    public List<Year> getAllYears() {
        return yearRepository.findAll();
    }

    @PostMapping
    public Year createYear(@RequestBody Year year) {
        return yearRepository.save(year);
    }
}
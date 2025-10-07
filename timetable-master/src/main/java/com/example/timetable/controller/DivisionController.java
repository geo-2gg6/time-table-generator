package com.example.timetable.controller;

import com.example.timetable.model.Division;
import com.example.timetable.repository.DivisionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/divisions")
public class DivisionController {
    
    private final DivisionRepository divisionRepository;

    public DivisionController(DivisionRepository divisionRepository) {
        this.divisionRepository = divisionRepository;
    }

    @GetMapping
    public List<Division> getAllDivisions() {
        return divisionRepository.findAll();
    }

    @PostMapping
    public Division createDivision(@RequestBody Division division) {
        return divisionRepository.save(division);
    }
}
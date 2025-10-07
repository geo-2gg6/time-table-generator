// In: freyaros/timetable/timetable-1a9f0f35bc03addf6c0d3ea2a0d7c88f31226a51/src/main/java/com/example/timetable/controller/TimetableController.java
package com.example.timetable.controller;

import com.example.timetable.model.Timetable;
import com.example.timetable.service.TimetableGeneratorService;
import com.example.timetable.service.TimetableService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/timetables")
public class TimetableController {

    private final TimetableService timetableService;
    private final TimetableGeneratorService timetableGeneratorService;

    public TimetableController(TimetableService timetableService, TimetableGeneratorService timetableGeneratorService) {
        this.timetableService = timetableService;
        this.timetableGeneratorService = timetableGeneratorService;
    }

    @PostMapping("/generate/{divisionId}")
    public ResponseEntity<Void> generateTimetable(@PathVariable Long divisionId) {
        try {
            timetableGeneratorService.generateTimetableForDivision(divisionId);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            // This will send a more descriptive error to the frontend
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        }
    }
    
    @GetMapping("/division/{id}")
    public List<Timetable> getDivisionTimetable(@PathVariable Long id) {
        return timetableService.getTimetableByDivision(id);
    }

    @GetMapping("/teacher/{id}")
    public List<Timetable> getTeacherTimetable(@PathVariable Long id) {
        return timetableService.getTimetableByTeacher(id);
    }
    
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTimetableEntry(@PathVariable Long id) {
        timetableService.deleteTimetable(id);
    }
}
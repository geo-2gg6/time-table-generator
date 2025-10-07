// In: freyaros/timetable/timetable-1a9f0f35bc03addf6c0d3ea2a0d7c88f31226a51/src/main/java/com/example/timetable/service/TimetableGeneratorService.java
package com.example.timetable.service;

import com.example.timetable.model.*;
import com.example.timetable.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
public class TimetableGeneratorService {

    private final TimetableRepository timetableRepository;
    private final TeacherRepository teacherRepository;
    private final SubjectRepository subjectRepository;
    private final DivisionRepository divisionRepository;

    public TimetableGeneratorService(TimetableRepository timetableRepository, TeacherRepository teacherRepository,
                                     SubjectRepository subjectRepository, DivisionRepository divisionRepository) {
        this.timetableRepository = timetableRepository;
        this.teacherRepository = teacherRepository;
        this.subjectRepository = subjectRepository;
        this.divisionRepository = divisionRepository;
    }

    @Transactional
    public void generateTimetableForDivision(Long divisionId) {
        Division division = divisionRepository.findById(divisionId)
                .orElseThrow(() -> new RuntimeException("Division not found"));
        
        // Fetch only subjects relevant to the division's department and year
        List<Subject> subjectsForDivision = subjectRepository.findByDepartmentIdAndYearId(
                division.getDepartment().getId(), division.getYear().getId());
        
        List<Teacher> teachers = teacherRepository.findAll();
        
        if (subjectsForDivision.isEmpty()) {
            throw new RuntimeException("No subjects found for this division. Please add subjects first.");
        }
        if (teachers.isEmpty()) {
            throw new RuntimeException("No teachers found. Please add teachers first.");
        }

        // Clear existing timetable for this division
        timetableRepository.deleteAll(timetableRepository.findByDivisionId(divisionId));

        final List<String> TIME_SLOTS = List.of("09:00-10:00", "10:00-11:00", "11:00-12:00", "13:00-14:00", "14:00-15:00");
        final List<String> DAYS = List.of("MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY");

        // A simple greedy algorithm for generation
        for (String day : DAYS) {
            for (String slot : TIME_SLOTS) {
                Collections.shuffle(subjectsForDivision);
                boolean slotFilled = false;
                for (Subject subject : subjectsForDivision) {
                    Collections.shuffle(teachers);
                    for (Teacher teacher : teachers) {
                        // Check if this teacher is available at this time
                        if (isTeacherAvailable(teacher.getId(), day, slot)) {
                            Timetable newEntry = new Timetable();
                            newEntry.setDayOfWeek(day);
                            newEntry.setTimeSlot(slot);
                            newEntry.setDivision(division);
                            newEntry.setSubject(subject);
                            newEntry.setTeacher(teacher);
                            timetableRepository.save(newEntry);
                            slotFilled = true;
                            break; // Teacher found, move to next slot
                        }
                    }
                    if (slotFilled) {
                        break; // Slot filled, move to next slot
                    }
                }
            }
        }
    }

    private boolean isTeacherAvailable(Long teacherId, String dayOfWeek, String timeSlot) {
        return timetableRepository.findByTeacherIdAndDayOfWeekAndTimeSlot(teacherId, dayOfWeek, timeSlot).isEmpty();
    }
}
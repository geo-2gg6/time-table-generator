// In: freyaros/timetable/timetable-1a9f0f35bc03addf6c0d3ea2a0d7c88f31226a51/src/main/java/com/example/timetable/repository/SubjectRepository.java
package com.example.timetable.repository;

import com.example.timetable.model.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List; // Make sure to import java.util.List

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
    // ADD THIS METHOD
    List<Subject> findByDepartmentIdAndYearId(Long departmentId, Long yearId);
}
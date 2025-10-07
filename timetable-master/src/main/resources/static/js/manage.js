// freyaros/timetable/timetable-1a9f0f35bc03addf6c0d3ea2a0d7c88f31226a51/src/main/resources/static/js/manage.js
document.addEventListener('DOMContentLoaded', () => {
    // Teacher
    const teacherForm = document.getElementById('teacher-form');
    const teachersList = document.getElementById('teachers-list');

    // Department
    const departmentForm = document.getElementById('department-form');
    const departmentsList = document.getElementById('departments-list');
    
    // Year (NEW)
    const yearForm = document.getElementById('year-form');
    const yearsList = document.getElementById('years-list');

    // Division (NEW)
    const divisionForm = document.getElementById('division-form');
    const divisionsList = document.getElementById('divisions-list');
    const divisionDepartmentSelect = document.getElementById('division-department');
    const divisionYearSelect = document.getElementById('division-year');

    // Subject
    const subjectForm = document.getElementById('subject-form');
    const subjectsList = document.getElementById('subjects-list');
    const subjectDepartmentSelect = document.getElementById('subject-department');
    const subjectYearSelect = document.getElementById('subject-year');

    // --- Load Functions ---
    async function loadTeachers() {
        const teachers = await getTeachers();
        teachersList.innerHTML = teachers.map(t => `<li>${t.name} (${t.maxWeeklyHours} hrs/wk)</li>`).join('');
    }

    async function loadDepartments() {
        const departments = await getDepartments();
        const options = departments.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
        departmentsList.innerHTML = departments.map(d => `<li>${d.name}</li>`).join('');
        subjectDepartmentSelect.innerHTML = options;
        divisionDepartmentSelect.innerHTML = options; // Also populate division dropdown
    }

    async function loadYears() {
        const years = await getYears();
        const options = years.map(y => `<option value="${y.id}">${y.name}</option>`).join('');
        yearsList.innerHTML = years.map(y => `<li>${y.name}</li>`).join('');
        subjectYearSelect.innerHTML = options;
        divisionYearSelect.innerHTML = options; // Also populate division dropdown
    }
    
    async function loadDivisions() {
        const divisions = await getDivisions();
        divisionsList.innerHTML = divisions.map(d => `<li>${d.year.name} - ${d.department.name} - ${d.name}</li>`).join('');
    }

    async function loadSubjects() {
        const subjects = await getSubjects();
        subjectsList.innerHTML = subjects.map(s => `<li>${s.name} (${s.code})</li>`).join('');
    }

    // --- Form Event Listeners ---
    teacherForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('teacher-name').value;
        const maxWeeklyHours = document.getElementById('teacher-hours').value;
        await createTeacher({ name, maxWeeklyHours });
        loadTeachers();
        teacherForm.reset();
    });

    departmentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('department-name').value;
        await createDepartment({ name });
        loadDepartments();
        departmentForm.reset();
    });
    
    yearForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('year-name').value;
        await createYear({ name });
        loadYears();
        yearForm.reset();
    });

    divisionForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('division-name').value;
        const departmentId = divisionDepartmentSelect.value;
        const yearId = divisionYearSelect.value;
        await createDivision({ name, department: { id: departmentId }, year: { id: yearId } });
        loadDivisions();
        divisionForm.reset();
    });

    subjectForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('subject-name').value;
        const code = document.getElementById('subject-code').value;
        const departmentId = subjectDepartmentSelect.value;
        const yearId = subjectYearSelect.value;
        await createSubject({ name, code, department: { id: departmentId }, year: { id: yearId } });
        loadSubjects();
        subjectForm.reset();
    });

    // --- Initial data load ---
    loadTeachers();
    loadDepartments();
    loadYears();
    loadDivisions();
    loadSubjects();
});
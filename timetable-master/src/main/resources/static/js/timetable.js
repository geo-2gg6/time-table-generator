// freyaros/timetable/timetable-1a9f0f35bc03addf6c0d3ea2a0d7c88f31226a51/src/main/resources/static/js/timetable.js
document.addEventListener('DOMContentLoaded', () => {
    const divisionSelect = document.getElementById('division-select');
    const generateBtn = document.getElementById('generate-btn');
    const timetableGrid = document.getElementById('timetable-grid');
    const timetableHeading = document.getElementById('timetable-heading');

    const TIME_SLOTS = ["09:00-10:00", "10:00-11:00", "11:00-12:00", "13:00-14:00", "14:00-15:00"];
    const DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"];

    async function populateDivisions() {
        const divisions = await getDivisions();
        divisions.forEach(div => {
            const option = document.createElement('option');
            option.value = div.id;
            option.textContent = `${div.year.name} - ${div.department.name} - ${div.name}`;
            divisionSelect.appendChild(option);
        });
    }

    function renderTimetableGrid(timetableData = []) {
        timetableGrid.innerHTML = '';
        const header = timetableGrid.createTHead().insertRow();
        header.insertCell().textContent = "Time";
        DAYS.forEach(day => header.insertCell().textContent = day);

        const tbody = timetableGrid.createTBody();
        TIME_SLOTS.forEach(slot => {
            const row = tbody.insertRow();
            row.insertCell().textContent = slot;
            DAYS.forEach(day => {
                const cell = row.insertCell();
                const entry = timetableData.find(e => e.dayOfWeek === day && e.timeSlot === slot);
                if (entry) {
                    cell.innerHTML = `<strong>${entry.subject.name}</strong><br><small>${entry.teacher.name}</small>`;
                }
            });
        });
    }

    async function displayTimetable(divisionId) {
        if (divisionId) {
            const timetable = await getTimetableForDivision(divisionId);
            timetableHeading.textContent = `Timetable for ${divisionSelect.options[divisionSelect.selectedIndex].text}`;
            renderTimetableGrid(timetable);
        } else {
            timetableHeading.textContent = '';
            renderTimetableGrid();
        }
    }

    divisionSelect.addEventListener('change', () => {
        displayTimetable(divisionSelect.value);
    });

    generateBtn.addEventListener('click', async () => {
        const divisionId = divisionSelect.value;
        if (!divisionId) {
            alert('Please select a division first.');
            return;
        }
        try {
            generateBtn.textContent = 'Generating...';
            generateBtn.disabled = true;
            await generateTimetable(divisionId);
            await displayTimetable(divisionId); // Refresh the view
        } catch (error) {
            console.error('Generation failed:', error);
            alert('Failed to generate timetable. Check console for details.');
        } finally {
            generateBtn.textContent = 'Generate Timetable';
            generateBtn.disabled = false;
        }
    });

    populateDivisions();
    renderTimetableGrid();
});
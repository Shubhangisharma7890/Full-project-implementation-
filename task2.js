document.addEventListener('DOMContentLoaded', () => {
    const noteInput = document.getElementById('noteInput');
    const addNoteBtn = document.getElementById('addNoteBtn');
    const notesContainer = document.getElementById('notesContainer');

    // Load notes from localStorage
    let notes = JSON.parse(localStorage.getItem('notes')) || [];

    const saveNotes = () => {
        localStorage.setItem('notes', JSON.stringify(notes));
    };

    const renderNotes = () => {
        notesContainer.innerHTML = '';
        notes.forEach((note, index) => {
            const noteDiv = document.createElement('div');
            noteDiv.classList.add('note-item');
            noteDiv.innerHTML = `
                <span>${note}</span>
                <button data-index="${index}">Delete</button>
            `;
            notesContainer.appendChild(noteDiv);
        });
    };

    addNoteBtn.addEventListener('click', () => {
        const newNote = noteInput.value.trim();
        if (newNote) {
            notes.push(newNote);
            noteInput.value = '';
            saveNotes();
            renderNotes();
        }
    });

    notesContainer.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON') {
            const indexToDelete = event.target.dataset.index;
            notes.splice(indexToDelete, 1);
            saveNotes();
            renderNotes();
        }
    });

    // Initial render
    renderNotes();
});
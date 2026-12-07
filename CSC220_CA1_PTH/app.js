const students = [
    { name: "Anna", score: 82 },
    { name: "Boon", score: 95 },
    { name: "Chai", score: 58 }
];
const PASS_MARK = 60;

const isPassed = ({ score }) => score >= PASS_MARK;

const getPassed = (list) =>
    list
        .filter(isPassed)
        .map(({ name, score }) => `Passed: ${name} (${score})`);



const form = document.querySelector("#student-form");
const nameInput = document.querySelector("#name");
const scoreInput = document.querySelector("#score");
const list = document.querySelector("#list");
const summary = document.querySelector("#summary");
const average = document.querySelector("#average");



form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = nameInput.value.trim();
    const scoreText = scoreInput.value.trim();

    if (!name || scoreText === "") {
        return;
    }

    const score = Number(scoreText);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
        alert("Please enter a score between 0 and 100.");
        return;
    }

    students.push({ name, score });

    render();

    form.reset();
    nameInput.focus();

});



list.addEventListener("click", (e) => {

    const button = e.target.closest(".remove");

    if (!button || !list.contains(button)) {
        return;
    }

    const index = Number(button.closest("li").dataset.index);

    students.splice(index, 1);

    render();

});



const render = () => {

    list.innerHTML = "";

    students.forEach((student, index) => {

        const { name, score } = student;

        const li = document.createElement("li");

        li.textContent = `${name} (${score})`;

        li.dataset.index = index;

        // Highlight passed students

        if (isPassed(student)) {
            li.classList.add("passed");
        }


        const removeBtn = document.createElement("button");

        removeBtn.textContent = "✕";

        removeBtn.classList.add("remove");

        li.append(removeBtn);

        list.append(li);

    });



    const passedCount = getPassed(students).length;

    summary.textContent =
        `Passed: ${passedCount} of ${students.length}`;



    if (students.length === 0) {

        average.textContent = "Average: -";

    } else {

        const total = students.reduce(
            (sum, student) => sum + student.score,
            0
        );

        const classAverage = total / students.length;

        average.textContent =
            `Average: ${classAverage.toFixed(1)}`;

    }

};



render();

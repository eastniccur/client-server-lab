const eventList = document.querySelector("#event-list");
const eventForm = document.querySelector("form");

function renderEvent(event) {
  const li = document.createElement("li");
  li.textContent = event.title;
  eventList.appendChild(li);
}

fetch("http://localhost:5000/events")
  .then((response) => response.json())
  .then((events) => {
    events.forEach(renderEvent);
  })
  .catch((error) => {
    console.error("Failed to load events:", error);
  });

eventForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const titleInput = document.querySelector("#title");
  const title = titleInput.value.trim();

  if (!title) {
    alert("Please enter an event title.");
    return;
  }

  fetch("http://localhost:5000/events", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  })
    .then((response) => response.json())
    .then((newEvent) => {
      renderEvent(newEvent);
      titleInput.value = "";
    })
    .catch((error) => {
      console.error("Failed to add event:", error);
    });
});
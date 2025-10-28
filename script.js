fetch('events.json')
  .then(response => response.json())
  .then(data => {
    const list = document.getElementById('calendar-list');
    data.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.date} – ${item.event}`;
      list.appendChild(li);
    });
  })
  .catch(error => console.error('Error fetching calendar:', error));

const bookingForm = document.getElementById('bookingForm');
    const bookingList = document.getElementById('bookingList');

    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const service = document.getElementById('service').value;
      const date = document.getElementById('date').value;
      const time = document.getElementById('time').value;

      const booking = document.createElement('div');
      booking.classList.add('booking');
      booking.innerHTML = `
        <h3>${service}</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
      `;

      bookingList.appendChild(booking);
      bookingForm.reset();
    });
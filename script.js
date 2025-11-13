// -------- REGISTER USER --------
function registerUser() {
  const phone = document.getElementById('phone').value;
  const dob = document.getElementById('dob').value;
  const parent = document.getElementById('parent').value;
  const friend = document.getElementById('friend').value;
  const photo = document.getElementById('photo').files[0];

  if (!phone || !dob || !parent || !friend || !photo) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const userData = { phone, dob, parent, friend, photo: e.target.result };
    localStorage.setItem("user", JSON.stringify(userData));
    alert("✅ Registration successful!");
    window.location.href = "login.html";
  };
  reader.readAsDataURL(photo);
}

// -------- LOGIN USER --------
function loginUser() {
  const loginPhone = document.getElementById("loginPhone").value;
  const loginDob = document.getElementById("loginDob").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.phone === loginPhone && user.dob === loginDob) {
    alert("✅ Login successful!");
    window.location.href = "sos.html";
  } else {
    alert("❌ Invalid phone number or password!");
  }
}

// -------- LOAD USER DETAILS ON SOS PAGE --------
window.addEventListener("load", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const photo = document.getElementById("userPhoto");
  const contacts = document.getElementById("userContacts");

  if (photo && contacts && user) {
    photo.src = user.photo;
    contacts.innerHTML = `
      📞 Parent: <b>${user.parent}</b><br>
      👭 Friend: <b>${user.friend}</b>
    `;
  }
});

// -------- SEND NORMAL SMS ALERT --------
function sendSOS() {
  if (!navigator.geolocation) {
    alert("❌ Geolocation not supported by this browser!");
    return;
  }

  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
    const user = JSON.parse(localStorage.getItem("user"));

    const message = `🚨 I am in danger! Please help me!\nMy location: ${mapLink}`;
    
    // Send to parent first
    const smsParent = `sms:${user.parent}?body=${encodeURIComponent(message)}`;
    window.open(smsParent);

    // Then to friend after a short delay
    setTimeout(() => {
      const smsFriend = `sms:${user.friend}?body=${encodeURIComponent(message)}`;
      window.open(smsFriend);
    }, 1500);

    document.getElementById("sosMessage").innerHTML = `
      ✅ SOS ready!<br><br>
      Message: <b>"I am in danger! Please help me!"</b><br>
      Sent to: ${user.parent} & ${user.friend}
    `;

    const beep = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
    beep.play();
  });
}


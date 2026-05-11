let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editId = null;
function updateContactsText() {
  document.getElementById("contactsText").innerText =
    `Manage and organize your ${contacts.length} contacts`;
}
function saveData() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function displayContacts(list = contacts) {
  let container = document.getElementById("contactsContainer");
  container.innerHTML = "";

  list.forEach(c => {
    container.innerHTML += `
      <div class="col-md-6">
        <div class="contact-card p-3">

          <!-- HEADER -->
          <div class="d-flex align-items-center gap-3 mb-2">
            <div class="avatar">${c.name.charAt(0)}</div>
            <div>
              <h6 class="mb-0">${c.name}</h6>
              <small class="text-muted">${c.phone}</small>
            </div>
          </div>

          <!-- INFO -->
          <div class="info-item">
            <i class="fa fa-envelope purple"></i>
            <span>${c.email || "No Email"}</span>
          </div>

          <div class="info-item">
            <i class="fa fa-location-dot green"></i>
            <span>${c.location || "No Address"}</span>
          </div>


          <!-- TAGS -->
          <div class="mt-2 d-flex gap-2 flex-wrap">
            ${c.group ? `<span class="tag group">${c.group}</span>` : ""}
            ${c.favorite ? `<span class="tag fav">⭐ Favorite</span>` : ""}
            ${c.emergency ? `<span class="tag em">❤️ Emergency</span>` : ""}
          </div>

          <!-- ACTIONS -->
          <div class="actions mt-3 d-flex justify-content-between">

            <div class="d-flex gap-2">
              <a href="tel:${c.phone}" class="icon-btn call">
                <i class="fa fa-phone"></i>
              </a>

              <a href="mailto:${c.email || ""}" class="icon-btn mail">
                <i class="fa fa-envelope"></i>
              </a>
            </div>

            <div class="d-flex gap-2">

              <button class="icon-btn ${c.favorite ? "active" : ""}" onclick="toggleFav(${c.id})">
                <i class="fa fa-star"></i>
              </button>

              <button class="icon-btn ${c.emergency ? "active" : ""}" onclick="toggleEmergency(${c.id})">
                <i class="fa fa-heart"></i>
              </button>

              <button class="icon-btn" onclick="editContact(${c.id})">
                <i class="fa fa-pen"></i>
              </button>

              <button class="icon-btn" onclick="deleteContact(${c.id})">
                <i class="fa fa-trash"></i>
              </button>

            </div>

          </div>

        </div>
      </div>
    `;
  });

  updateStats();
  displaySideLists();
  updateContactsText() 
}

/* SIDE LISTS */
function displaySideLists() {
  let favContainer = document.getElementById("favorites");
  let emContainer = document.getElementById("emergency");

  favContainer.innerHTML = "";
  emContainer.innerHTML = "";

  contacts.forEach(c => {

    let item = `
      <div class="side-item">

        <div class="side-left">
          <div class="side-avatar">
            ${c.name.charAt(0).toUpperCase()}
          </div>

          <div class="side-text">
            <h6>${c.name}</h6>
            <span>${c.phone}</span>
          </div>
        </div>

        <a href="tel:${c.phone}" class="call-btn">
          <i class="fa fa-phone"></i>
        </a>

      </div>
    `;

    if (c.favorite) favContainer.innerHTML += item;
    if (c.emergency) emContainer.innerHTML += item;
  });
}

/* STATS */
function updateStats() {
  document.getElementById("totalCount").innerText = contacts.length;

  document.getElementById("favCount").innerText =
    contacts.filter(c => c.favorite).length;

  document.getElementById("emCount").innerText =
    contacts.filter(c => c.emergency).length;
}

/* VALIDATION */
function validateName(name) {
  return /^[A-Za-z\s]{3,30}$/.test(name);
}

function validateEgyptPhone(phone) {
  return /^01[0125][0-9]{8}$/.test(phone);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function saveContact() {

  let name = document.getElementById("name").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let email = document.getElementById("email").value.trim();
  let location = document.getElementById("location").value.trim();
  let group = document.getElementById("group").value;

  /* ERROR ELEMENTS */
  let nameError = document.getElementById("nameError");
  let phoneError = document.getElementById("phoneError");
  let emailError = document.getElementById("emailError");

  /* RESET ERRORS */
  nameError.innerText = "";
  phoneError.innerText = "";
  emailError.innerText = "";

  let isValid = true;

  /* NAME */
  if (name === "") {
    nameError.innerText = "Name is required";

    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name is required"
    });

    return;
  }

  if (!validateName(name)) {
    nameError.innerText = "Name must be 3-30 letters only";

    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name must be 3-30 letters only"
    });

    return;
  }

  /* PHONE */
  if (phone === "") {
    phoneError.innerText = "Phone is required";

    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Phone is required"
    });

    return;
  }

  if (!validateEgyptPhone(phone)) {
    phoneError.innerText = "Enter valid Egyptian number";

    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Enter valid Egyptian number"
    });

    return;
  }

 /* EMAIL */
if (email !== "" && !validateEmail(email)) {
  emailError.innerText = "Invalid email format";

  Swal.fire({
    icon: "error",
    title: "Invalid Email",
    text: "Please enter a valid email"
  });

  return;
}

  /* SUCCESS */
  if (editId !== null) {

    let index = contacts.findIndex(c => c.id === editId);

    contacts[index] = {
      ...contacts[index],
      name,
      phone,
      email,
      location,
      group
    };

    editId = null;

    Swal.fire({
      icon: "success",
      title: "Updated Successfully",
      timer: 1500,
      showConfirmButton: false
    });

  } else {

    contacts.push({
      id: Date.now(),
      name,
      phone,
      email,
      location,
      group,
      favorite: false,
      emergency: false
    });

    Swal.fire({
      icon: "success",
      title: "Contact Added",
      timer: 1500,
      showConfirmButton: false
    });
  }

  saveData();
  displayContacts();

  /* RESET FORM */
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
  document.getElementById("location").value = "";
  document.getElementById("group").value = "";

  bootstrap.Modal
    .getInstance(document.getElementById("contactModal"))
    .hide();
}
/* DELETE */
function deleteContact(id) {
  Swal.fire({
    title: "Are you sure?",
    text: "This contact will be permanently deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Delete",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6"
  }).then(res => {
    if (res.isConfirmed) {
      contacts = contacts.filter(c => c.id !== id);
      saveData();
      displayContacts();

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been removed.",
        timer: 1500,
        showConfirmButton: false
      });
    }
  });
}

/* EDIT */
function editContact(id) {
  let c = contacts.find(x => x.id === id);
  if (!c) return;

  document.getElementById("name").value = c.name;
  document.getElementById("phone").value = c.phone;
  document.getElementById("email").value = c.email;
  document.getElementById("location").value = c.location;
  document.getElementById("group").value = c.group || "";

  editId = id;

  new bootstrap.Modal(document.getElementById("contactModal")).show();
}

/* FAVORITE */
function toggleFav(id) {
  contacts = contacts.map(c =>
    c.id === id ? { ...c, favorite: !c.favorite } : c
  );

  saveData();
  displayContacts();
}

/* EMERGENCY */
function toggleEmergency(id) {
  contacts = contacts.map(c =>
    c.id === id ? { ...c, emergency: !c.emergency } : c
  );

  saveData();
  displayContacts();
}

/* SEARCH */
document.getElementById("search").addEventListener("input", function () {
  let val = this.value.toLowerCase();

  let filtered = contacts.filter(c =>
    `${c.name} ${c.phone} ${c.email}`
      .toLowerCase()
      .includes(val)
  );

  displayContacts(filtered);
});

/* INIT */
displayContacts();
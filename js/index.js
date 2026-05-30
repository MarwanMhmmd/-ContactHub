const fullnameInput = document.getElementById("fullname");
const phoneInput = document.getElementById("contactPhone");
const emailInput = document.getElementById("contactEmail");
const addressInput = document.getElementById("contactAddress");
const groupInput = document.getElementById("contactGroup");
const notesInput = document.getElementById("contactNotes");
const favoriteCheck = document.getElementById("favoriteCheck");
const emergencyCheck = document.getElementById("emergencyCheck");

var searchInput = document.getElementById("searchInput") ;

let contactList = [];
let contactListFav = [];
let contactListEmr = [];

var currentIndex;

if (localStorage.getItem("contacts") !== null) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  displayContact();
  getfaveItem();
  getemrItem();
  updateStats();
}

function addContact() {
  const contact = {
    name: fullnameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
  };
  contactList.push(contact);
  console.log(contactList);
  localStorage.setItem("contacts", JSON.stringify(contactList));

    clearform();
    displayContact();
    getfaveItem();
    getemrItem();
    updateStats();
}

function displayContact() {
  var cartona = "";

  for (let i = 0; i < contactList.length; i++) {
    cartona += `
<div class="col-12 col-md-6">
  <div class="contact-card">

    <!-- HEADER -->
    <div class="d-flex align-items-start justify-content-between p-3 pb-0">

      <div class="d-flex align-items-center gap-3">

        <!-- AVATAR -->
        <div class="position-relative">
          <div class="avatar-letters bg-pink-avatar">
            ${
              contactList[i].name
                ? contactList[i].name.charAt(0).toUpperCase()
                : "?"
            }
          </div>

        ${contactList[i].favorite
  ? `<span class="avatar-badge bg-warning">
       <i class="fa-solid fa-star text-white"></i>
     </span>`
  : contactList[i].emergency
  ? `<span class="avatar-badge bg-refined-red">
       <i class="fa-solid fa-heart-pulse text-white "></i>
     </span>`
  : ""
}
        </div>

        <!-- NAME + PHONE -->
        <div>
          <h5 class="contact-name mb-1">
            ${contactList[i].name}
          </h5>

          <div class="contact-info-item text-primary">
            <i class="fa-solid fa-phone me-1"></i>
            ${contactList[i].phone}
          </div>
        </div>

      </div>
    </div>

    <!-- BODY -->
    <div class="p-3 pt-2">

      <div class="contact-info-item mb-2">
        <i class="fa-solid fa-envelope me-2 text-muted"></i>
        ${contactList[i].email || ""}
      </div>

      <div class="contact-info-item mb-3">
        <i class="fa-solid fa-location-dot me-2 text-muted"></i>
        ${contactList[i].address || ""}
      </div>

      <span class="badge-tag tag-work">
        ${contactList[i].group || ""}
      </span>

    </div>

    <!-- FOOTER -->
    <div class="contact-card-footer d-flex align-items-center justify-content-between p-3 border-top bg-light-footer">

      <!-- CALL / MAIL -->
      <div class="d-flex gap-2">
        <button class="action-circle-btn btn-call">
          <i class="fa-solid fa-phone"></i>
        </button>

        <button class="action-circle-btn btn-mail">
          <i class="fa-solid fa-envelope"></i>
        </button>
      </div>

      <!-- ACTIONS -->


      <div class="d-flex gap-3 text-muted fs-6 align-items-center">

        
${contactList[i].favorite ? `<i onclick="toggleFav(${i})" style="color: gold;" class="fa-solid fa-star cursor-pointer"></i>` :
    `<i onclick="toggleFav(${i})" class="fa-regular fa-star cursor-pointer"></i>`
}


        ${contactList[i].emergency ? `<i onclick="toggleEmr(${i})" style="color: red;" class="fa-solid fa-heart-pulse cursor-pointer"></i>` :
    `<i onclick="toggleEmr(${i})" class="fa-solid fa-heart cursor-pointer"></i>`
        }
        

        <i
        onclick="updateContact(${i})"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
        class="fa-solid fa-pen cursor-pointer icon-hover-edit"></i>

        <i onclick="deleteContact(${i})"
   class="fa-solid fa-trash cursor-pointer icon-hover-delete"></i>

      </div>

    </div>

  </div>
</div>
`;
  }

  document.getElementById("contactContainer").innerHTML = cartona;
}




function getfaveItem() {
  
    contactListFav = [];

    let cartona = "";

    for (let i = 0; i < contactList.length; i++) {

        if (contactList[i].favorite) {
            contactListFav.push(contactList[i]);
        }
    }

    for (let i = 0; i < contactListFav.length; i++) {

        cartona += `
            <div class="d-flex align-items-center justify-content-between p-2 rounded hover-bg-light">

                <div class="d-flex align-items-center gap-2">

                    <div class="avatar-letters-sm bg-pink-avatar">
                        ${contactListFav[i].name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <div class="fw-bold text-dark small">
                            ${contactListFav[i].name}
                        </div>

                        <small class="text-muted contact-sub-phone">
                            ${contactListFav[i].phone}
                        </small>
                    </div>

                </div>

                <button class="action-circle-btn btn-call-sm">
                    <i class="fa-solid fa-phone"></i>
                </button>

            </div>
        `;
    }

    document.getElementById("favoriteContainer").innerHTML = cartona;
}


function getemrItem() {

contactListEmr = [];
    let cartona = "";

    for (let i = 0; i < contactList.length; i++) {

        if (contactList[i].emergency) {
            contactListEmr.push(contactList[i]);
        }
    }

    for (let i = 0; i < contactListEmr.length; i++) {

        cartona += `
            <div class="d-flex align-items-center justify-content-between p-2 rounded hover-bg-light">

                <div class="d-flex align-items-center gap-2">

                    <div class="avatar-letters-sm bg-blue-avatar">
                        ${contactListEmr[i].name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <div class="fw-bold text-dark small">
                            ${contactListEmr[i].name}
                        </div>

                        <small class="text-muted contact-sub-phone">
                            ${contactListEmr[i].phone}
                        </small>
                    </div>

                </div>

                <button class="action-circle-btn btn-emer-sm">
                    <i class="fa-solid fa-phone"></i>
                </button>

            </div>
        `;
    }

    document.getElementById("emergencyContainer").innerHTML = cartona;
}


function toggleFav(index){
    contactList[index].favorite = !contactList[index].favorite;
    localStorage.setItem("contacts", JSON.stringify(contactList));
    displayContact();
    getfaveItem();
    getemrItem();
    updateStats();
}

function toggleEmr(index){
    contactList[index].emergency = !contactList[index].emergency;
    localStorage.setItem("contacts", JSON.stringify(contactList));
    displayContact();
    getemrItem();
    getfaveItem();
    updateStats();
}




function updateContact(index) {

currentIndex = index;
document.getElementById("addcontactBtn").classList.add("d-none");
document.getElementById("updatecontactBtn").classList.remove("d-none");


fullnameInput.value = contactList[index].name;
phoneInput.value = contactList[index].phone;
emailInput.value = contactList[index].email;
addressInput.value = contactList[index].address;
groupInput.value = contactList[index].group;
notesInput.value = contactList[index].notes;
favoriteCheck.checked = contactList[index].favorite;
emergencyCheck.checked = contactList[index].emergency;
}

function updateItem() {

    const contact = {
    name: fullnameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
}
contactList.splice(currentIndex, 1, contact);
localStorage.setItem("contacts", JSON.stringify(contactList));
clearform();
displayContact();
    getfaveItem();
    getemrItem();
    updateStats();

    document.getElementById("addcontactBtn").classList.remove("d-none");
    document.getElementById("updatecontactBtn").classList.add("d-none");
}


function searchContact() {
console.log(searchInput.value );
var cartona = "";
for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].name.toUpperCase().includes(searchInput.value.toUpperCase())|| contactList[i].phone.includes(searchInput.value) || contactList[i].email.toUpperCase().includes(searchInput.value.toUpperCase())) {
cartona += `
<div class="col-12 col-md-6">
  <div class="contact-card">

    <!-- HEADER -->
    <div class="d-flex align-items-start justify-content-between p-3 pb-0">

      <div class="d-flex align-items-center gap-3">

        <!-- AVATAR -->
        <div class="position-relative">
          <div class="avatar-letters bg-pink-avatar">
            ${
              contactList[i].name
                ? contactList[i].name.charAt(0).toUpperCase()
                : "?"
            }
          </div>

        ${contactList[i].favorite
  ? `<span class="avatar-badge bg-warning">
       <i class="fa-solid fa-star text-white"></i>
     </span>`
  : contactList[i].emergency
  ? `<span class="avatar-badge bg-refined-red">
       <i class="fa-solid fa-heart-pulse text-white "></i>
     </span>`
  : ""
}
        </div>

        <!-- NAME + PHONE -->
        <div>
          <h5 class="contact-name mb-1">
            ${contactList[i].name}
          </h5>

          <div class="contact-info-item text-primary">
            <i class="fa-solid fa-phone me-1"></i>
            ${contactList[i].phone}
          </div>
        </div>

      </div>
    </div>

    <!-- BODY -->
    <div class="p-3 pt-2">

      <div class="contact-info-item mb-2">
        <i class="fa-solid fa-envelope me-2 text-muted"></i>
        ${contactList[i].email || ""}
      </div>

      <div class="contact-info-item mb-3">
        <i class="fa-solid fa-location-dot me-2 text-muted"></i>
        ${contactList[i].address || ""}
      </div>

      <span class="badge-tag tag-work">
        ${contactList[i].group || ""}
      </span>

    </div>

    <!-- FOOTER -->
    <div class="contact-card-footer d-flex align-items-center justify-content-between p-3 border-top bg-light-footer">

      <!-- CALL / MAIL -->
      <div class="d-flex gap-2">
        <button class="action-circle-btn btn-call">
          <i class="fa-solid fa-phone"></i>
        </button>

        <button class="action-circle-btn btn-mail">
          <i class="fa-solid fa-envelope"></i>
        </button>
      </div>

      <!-- ACTIONS -->


      <div class="d-flex gap-3 text-muted fs-6 align-items-center">

        
${contactList[i].favorite ? `<i onclick="toggleFav(${i})" style="color: gold;" class="fa-solid fa-star cursor-pointer"></i>` :
    `<i onclick="toggleFav(${i})" class="fa-regular fa-star cursor-pointer"></i>`
}


        ${contactList[i].emergency ? `<i onclick="toggleEmr(${i})" style="color: red;" class="fa-solid fa-heart-pulse cursor-pointer"></i>` :
    `<i onclick="toggleEmr(${i})" class="fa-solid fa-heart cursor-pointer"></i>`
        }
        

        <i
        onclick="updateContact(${i})"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
        class="fa-solid fa-pen cursor-pointer icon-hover-edit"></i>

        <i class="fa-solid fa-trash cursor-pointer icon-hover-delete"></i>

      </div>

    </div>

  </div>
</div>
`;
    }
}
document.getElementById("contactContainer").innerHTML = cartona;
}


function updateStats() {

    document.getElementById("totalCount").innerHTML = contactList.length;

    document.getElementById("favCount").innerHTML = contactListFav.length;

    document.getElementById("emrCount").innerHTML = contactListEmr.length;
}


function deleteContact(index) {

    contactList.splice(index, 1);

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContact();
    getfaveItem();
    getemrItem();
    updateStats();
}





function clearform() {
  fullnameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  favoriteCheck.checked = false;
  emergencyCheck.checked = false;
}

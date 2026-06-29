// ===============================
// PROFILE IMAGE PREVIEW
// ===============================
const profileImage = document.getElementById("profileImage");
const previewImage = document.getElementById("previewImage");

profileImage.addEventListener("change", (e) => {
    const file = e.target.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = () => {
            previewImage.src = reader.result;
        };

        reader.readAsDataURL(file);
    }
});


// ===============================
// PASSWORD SHOW / HIDE
// ===============================
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");
    }
});


// ===============================
// PASSWORD STRENGTH
// ===============================
const strength = document.getElementById("strength");

password.addEventListener("input", () => {
    const value = password.value;
    let score = 0;

    if (value.length >= 6) score++;
    if (value.length >= 10) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[@$!%*?&]/.test(value)) score++;

    if (score <= 2) {
        strength.textContent = "Weak 🔴";
        strength.style.color = "red";
    } else if (score <= 4) {
        strength.textContent = "Medium 🟡";
        strength.style.color = "orange";
    } else {
        strength.textContent = "Strong 🟢";
        strength.style.color = "green";
    }
});


// ===============================
// AUTO CUSTOMER ID
// ===============================
const generateID = () => {
    return "CUS" + Math.floor(1000 + Math.random() * 9000);
};


// ===============================
// VALIDATION
// ===============================
const validateForm = () => {

    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const state = document.getElementById("state").value;
    const address = document.getElementById("address").value.trim();
    const terms = document.getElementById("terms").checked;
    const gender = document.querySelector('input[name="gender"]:checked');

    if (name.length < 3) {
        alert("Enter valid full name");
        return false;
    }

    if (username.length < 4) {
        alert("Enter valid username");
        return false;
    }

    if (!email.includes("@")) {
        alert("Enter valid email");
        return false;
    }

    if (phone.length !== 10 || isNaN(phone)) {
        alert("Enter valid 10-digit phone number");
        return false;
    }

    if (!dob) {
        alert("Select date of birth");
        return false;
    }

    if (!state) {
        alert("Select state");
        return false;
    }

    if (!gender) {
        alert("Select gender");
        return false;
    }

    if (address.length < 5) {
        alert("Enter valid address");
        return false;
    }

    if (!terms) {
        alert("Accept Terms & Conditions");
        return false;
    }

    return true;
};


// ===============================
// DISPLAY CUSTOMER CARD
// ===============================
const displayCard = (customer) => {

    const card = document.getElementById("customerCard");

    card.innerHTML = `
        <h2 style="text-align:center;color:#6a11cb;">
            🎉 Registration Successful
        </h2>

        <div style="text-align:center;">
            <img src="${customer.image}" 
                 style="width:100px;height:100px;border-radius:50%;">
        </div>

        <p><b>🆔 ID:</b> ${customer.id}</p>
        <p><b>👤 Name:</b> ${customer.name}</p>
        <p><b>🧑 Username:</b> ${customer.username}</p>
        <p><b>📧 Email:</b> ${customer.email}</p>
        <p><b>📱 Phone:</b> ${customer.phone}</p>
        <p><b>🎂 DOB:</b> ${customer.dob}</p>
        <p><b>🌍 State:</b> ${customer.state}</p>
        <p><b>🚻 Gender:</b> ${customer.gender}</p>
        <p><b>🏠 Address:</b> ${customer.address}</p>
        <p><b>📅 Date:</b> ${customer.date}</p>
    `;
};


// ===============================
// MAIN REGISTER FUNCTION (ARROW FUNCTION)
// ===============================
const registerCustomer = () => {

    if (!validateForm()) return;

    const customer = {
        id: generateID(),
        name: document.getElementById("name").value,
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        dob: document.getElementById("dob").value,
        state: document.getElementById("state").value,
        gender: document.querySelector('input[name="gender"]:checked').value,
        address: document.getElementById("address").value,
        image: previewImage.src,
        date: new Date().toLocaleDateString()
    };

    // SAVE TO LOCAL STORAGE
    localStorage.setItem("customer", JSON.stringify(customer));

    // DISPLAY CARD
    displayCard(customer);

    alert("Registration Successful 🎉");
};


// ===============================
// BUTTON CLICK EVENT
// ===============================
document.getElementById("registerBtn")
.addEventListener("click", registerCustomer);


// ===============================
// LOAD DATA FROM LOCAL STORAGE
// ===============================
window.onload = () => {

    const saved = localStorage.getItem("customer");

    if (saved) {
        displayCard(JSON.parse(saved));
    }
};

const els = {
  loginPage: document.getElementById("login-page"),
  fingerprintSection: document.getElementById("fingerprint-section"),
  orderPage: document.getElementById("order-page"),
  trackingPage: document.getElementById("tracking-page"),
  feedbackPage: document.getElementById("feedback-page"),

  fingerprintDiv: document.getElementById("fingerprint"),
  sendOtpBtn: document.getElementById("send-otp"),
  otpInput: document.getElementById("otp-input"),
  verifyOtpBtn: document.getElementById("verify-otp"),
  biometricBtn: document.getElementById("biometric-btn"),

  orderForm: document.getElementById("order-form"),
  orderStatus: document.getElementById("order-status"),
  cancelOrder: document.getElementById("cancel-order"),

  deliveryStatus: document.getElementById("delivery-status"),
  markDelivered: document.getElementById("mark-delivered"),

  stars: document.querySelectorAll("#rating .star"),
  feedback: document.getElementById("feedback"),
  submitFeedback: document.getElementById("submit-feedback"),
  backBtns: document.querySelectorAll(".back-btn"),
};

let generatedOtp = "";

// OTP flow
els.sendOtpBtn.addEventListener("click", () => {
  generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
  alert("OTP sent: " + generatedOtp);
  els.otpInput.classList.remove("hidden");
  els.verifyOtpBtn.classList.remove("hidden");
});

els.verifyOtpBtn.addEventListener("click", () => {
  if (els.otpInput.value === generatedOtp) {
    alert("OTP verified ✅");
    showOrderPage();
  } else {
    alert("Invalid OTP ❌");
  }
});

// Biometric flow
els.biometricBtn.addEventListener("click", () => {
  els.loginPage.classList.add("hidden");
  els.fingerprintSection.classList.remove("hidden");

  setTimeout(() => {
    els.fingerprintDiv.classList.add("scanned");
    setTimeout(() => {
      tryBiometricAuth();
    }, 1500);
  }, 2000);
});

function tryBiometricAuth() {
  alert("Fingerprint scanned successfully ✅ (demo)");
  showOrderPage();
}

function showOrderPage() {
  hideAll();
  els.orderPage.classList.remove("hidden");
}

// Order flow
els.orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const rice = 10, wheat = 5, sugar = 2;

  const deliveryTime = new Date(Date.now() + 30 * 60000).toLocaleTimeString();
  els.orderStatus.innerHTML = `
    <p>✅ Order placed: Rice ${rice}kg, Wheat ${wheat}kg, Sugar ${sugar}kg</p>
    <p>🚚 Expected delivery by: <b>${deliveryTime}</b></p>
  `;

  const utterance = new SpeechSynthesisUtterance(
    `Order placed. Rice 10 kilograms, Wheat 5 kilograms, and Sugar 2 kilograms. Expected delivery by ${deliveryTime}.`
  );
  speechSynthesis.speak(utterance);

  utterance.onend = () => {
    hideAll();
    els.trackingPage.classList.remove("hidden");
    els.deliveryStatus.textContent = `🚚 Expected delivery by ${deliveryTime}`;
  };
});

els.cancelOrder.addEventListener("click", () => {
  alert("Order cancelled ❌");
  els.orderStatus.innerHTML = "";
});

// Tracking → Delivered
els.markDelivered.addEventListener("click", () => {
  hideAll();
  els.feedbackPage.classList.remove("hidden");
});

// Rating stars logic
els.stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    els.stars.forEach((s, i) => {
      if (i <= index) {
        s.textContent = "⭐";
        s.classList.add("selected");
      } else {
        s.textContent = "☆";
        s.classList.remove("selected");
      }
    });
  });
});

// Feedback
els.submitFeedback.addEventListener("click", () => {
  const rating = document.querySelectorAll("#rating .star.selected").length;
  alert(`Thanks! Rating: ${rating} stars. Feedback: ${els.feedback.value}`);
  els.feedback.value = "";
});

// Back button logic
els.backBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    hideAll();
    document.getElementById(btn.dataset.back).classList.remove("hidden");
  });
});

function hideAll() {
  els.loginPage.classList.add("hidden");
  els.fingerprintSection.classList.add("hidden");
  els.orderPage.classList.add("hidden");
  els.trackingPage.classList.add("hidden");
  els.feedbackPage.classList.add("hidden");
}

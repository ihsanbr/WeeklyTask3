// Ambil elemen display
let display = document.getElementById("display");

// Fungsi untuk menambah nilai ke display
function appendValue(value) {
  display.value += value;
}

// Fungsi untuk menghapus semua isi display
function clearDisplay() {
  display.value = "";
}

// Fungsi untuk menghapus karakter terakhir
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Fungsi untuk menghitung hasil
function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

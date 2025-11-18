// Contoh data literasi NTB (bisa kamu ganti sesuai dataset)
const daerah = ["Mataram", "Lombok Barat", "Lombok Tengah", "Lombok Timur", "Sumbawa", "Dompu"];
const indeksLiterasi = [82, 76, 79, 81, 73, 70];
const fasilitasLiterasi = [25, 18, 20, 22, 15, 10];

// 1. Bar Chart
new Chart(document.getElementById("chart1"), {
  type: "bar",
  data: {
    labels: daerah,
    datasets: [{
      label: "Jumlah Fasilitas Literasi",
      data: fasilitasLiterasi,
      backgroundColor: "rgba(54, 162, 235, 0.6)"
    }]
  }
});

// 2. Line Chart
new Chart(document.getElementById("chart2"), {
  type: "line",
  data: {
    labels: daerah,
    datasets: [{
      label: "Indeks Literasi (IPLM)",
      data: indeksLiterasi,
      borderColor: "rgba(255, 99, 132, 0.8)",
      fill: false
    }]
  }
});

// 3. Pie Chart
new Chart(document.getElementById("chart3"), {
  type: "pie",
  data: {
    labels: ["Akses", "Partisipasi", "Dukungan"],
    datasets: [{
      data: [40, 35, 25],
      backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56"]
    }]
  }
});

// 4. Polar Area Chart
new Chart(document.getElementById("chart4"), {
  type: "polarArea",
  data: {
    labels: daerah,
    datasets: [{
      data: indeksLiterasi,
      backgroundColor: ["#4BC0C0", "#FF9F40", "#9966FF", "#FF6384", "#36A2EB", "#FFCE56"]
    }]
  }
});

// 5. Doughnut Chart
new Chart(document.getElementById("chart5"), {
  type: "doughnut",
  data: {
    labels: ["Perpustakaan", "TBM", "Digital"],
    datasets: [{
      data: [50, 30, 20],
      backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56"]
    }]
  }
});

// 6. Radar Chart
new Chart(document.getElementById("chart6"), {
  type: "radar",
  data: {
    labels: ["Lombok", "Sumbawa"],
    datasets: [{
      label: "Rata-rata Literasi",
      data: [79, 69],
      backgroundColor: "rgba(153, 102, 255, 0.4)"
    }]
  }
});

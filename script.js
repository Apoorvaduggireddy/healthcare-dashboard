const ctx = document.getElementById("bloodPressureChart");

new Chart(ctx, {
    type: "line",

    data: {
        labels: [
            "Oct, 2023",
            "Nov, 2023",
            "Dec, 2023",
            "Jan, 2024",
            "Feb, 2024",
            "Mar, 2024"
        ],

        datasets: [
            {
                label: "Systolic",
                data: [120, 115, 160, 110, 150, 160],
                borderColor: "#E66FD2",
                backgroundColor: "#E66FD2",
                borderWidth: 2,
                pointRadius: 5,
                tension: 0.4,
                fill: false
            },
            {
                label: "Diastolic",
                data: [110, 65, 110, 90, 70, 78],
                borderColor: "#8C6FE6",
                backgroundColor: "#8C6FE6",
                borderWidth: 2,
                pointRadius: 5,
                tension: 0.4,
                fill: false
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            y: {
                min: 60,
                max: 180,
                ticks: {
                    stepSize: 20
                }
            },

            x: {
                grid: {
                    display: false
                }
            }
        }
    }
});
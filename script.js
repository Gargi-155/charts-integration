// Reusable function to create charts
function createChart(ctx, type, labels, data, label) {
    return new Chart(ctx, {
        type: type,
        data: {
            labels: labels,
            datasets: [{
                label: label,
                data: data,
                backgroundColor: [
                    '#4a90e2',
                    '#50e3c2',
                    '#f5a623',
                    '#e94e77',
                    '#9013fe'
                ],
                borderWidth: 2,
                fill: type === "line" ? false : true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// Data
const labels = ["Jan", "Feb", "Mar", "Apr", "May"];
const salesData = [120, 190, 300, 250, 220];
const revenueData = [10, 15, 12, 18, 20];

// Bar Chart
const barCtx = document.getElementById("barChart").getContext("2d");
createChart(barCtx, "bar", labels, salesData, "Monthly Sales");

// Line Chart
const lineCtx = document.getElementById("lineChart").getContext("2d");
createChart(lineCtx, "line", labels, revenueData, "Revenue Growth");

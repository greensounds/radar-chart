//Initial Data
var dataIndex = {
  chartConfig: [
    {
      labels: [
        "Social Impact",
        "Infrastructure",
        "Market Attractiveness",
        "System Efficiency",
        "Innovation",
      ],
    },
  ],
  chartData: [
    {
      id: "1",
      city_name: "Warsaw",
      region: "Europe",
      global_data: [52.0, 21.6, 13.6, 55.2, 2.5],
      region_data: [65.0, 65.2, 33.0, 69.2, 23.1],
      city_data: [95.2, 25.28, 45.1, 32.1, 96.2],
    },
    {
      id: "2",
      city_name: "Kuala Lumpur",
      region: "Asia",
      global_data: [22.0, 71.6, 10.6, 25.2, 12.8],
      region_data: [75.0, 15.2, 12.7, 5.2, 53.6],
      city_data: [25.7, 25.28, 42.8, 56.2, 66.2],
    },
    {
      id: "3",
      city_name: "Mexico City",
      region: "Latin America",
      global_data: [27.2, 21.8, 13.6, 15.2, 102.5],
      region_data: [99.0, 62.7, 62.0, 34.2, 23.8],
      city_data: [55.2, 99.28, 45.1, 55.1, 26.2],
    },
  ],
};

//Create Radar Chart
function createChart() {
  const selectedCity = document.getElementById("cityName").value;

  //Filter city to display the correct one
  const filteredCity = dataIndex.chartData.filter(function (item) {
    return item.city_name === selectedCity;
  });

  const labels = dataIndex.chartConfig[0].labels
  const globalData = filteredCity[0].global_data
  const regionData = filteredCity[0].region_data
  const cityData = filteredCity[0].city_data
  const regionLabel = filteredCity[0].region
  const cityLabel = filteredCity[0].city_name

  //Data for radar Chart
  const data = {
    labels: labels,
    datasets: [
      {
        label: "Global",
        data: globalData,
        fill: true,
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        borderColor: "rgb(255, 99, 132)",
        pointBackgroundColor: "rgb(255, 99, 132)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgb(255, 99, 132)",
      },
      {
        label: regionLabel,
        data: regionData,
        fill: true,
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        borderColor: "rgb(54, 162, 235)",
        pointBackgroundColor: "rgb(54, 162, 235)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgb(54, 162, 235)",
      },
      {
        label: cityLabel,
        data: cityData,
        fill: true,
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgb(75, 192, 192)",
        pointBackgroundColor: "rgb(75, 192, 192)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgb(75, 192, 192)",
      },
    ],
  };

  let chart = Chart.getChart("myChart");

  //Destroy instance of chart if chart exists previously
  if (chart) {
    chart.destroy();
  }

  new Chart("myChart", {
    type: "radar",
    data: data,
    options: {
      elements: {
        line: {
          borderWidth: 2,
        },
      },
    },
  });
}

//Init Select Options
const citiesOptions = dataIndex.chartData.map(function (item) {
  return item.city_name;
});

//Init Select
createOptionsForSelect(citiesOptions);

const radarSelection = document.getElementById("radarSelect");

//Create Select
function createOptionsForSelect(cities) {
  const select = document.getElementById("radarSelect");

  cities.forEach(function (item) {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
}

//Create initial Chart
createChart();

//Update Chart when user selects other city
radarSelection.addEventListener("change", function (e) {
  document.getElementById("cityName").value = e.target.value;
  createChart();
});
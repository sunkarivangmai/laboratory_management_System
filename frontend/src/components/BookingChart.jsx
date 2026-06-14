import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
} from "recharts";

const BookingChart = ({
  analytics,
}) => {

  const data = [

    {
      name: "Booked",
      value: analytics.booked,
    },

    {
      name: "Confirmed",
      value: analytics.confirmed,
    },

    {
      name: "Processing",
      value: analytics.processing,
    },

    {
      name: "Completed",
      value: analytics.completed,
    },

    {
      name: "Cancelled",
      value: analytics.cancelled,
    },
  ];

  return (

    <PieChart
      width={400}
      height={300}
    >

      <Pie
        data={data}
        dataKey="value"
        outerRadius={100}
      >

        {data.map((entry, index) => (
          <Cell key={index} />
        ))}

      </Pie>

      <Tooltip />

    </PieChart>
  );
};

export default BookingChart;
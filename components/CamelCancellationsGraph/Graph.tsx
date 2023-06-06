import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { colors } from "../../lib/constants";
import {
  CustomTooltipContainer,
  Label,
  LabelContainer,
  LabelDot,
} from "./style";

function Graph() {
  const data = [
    {
      name: "Aug 21",
      pending: 4000,
      completed: 2400,
      amt: 2400,
    },
    {
      name: "Aug 22",
      pending: 3000,
      completed: 1398,
      amt: 2210,
    },
    {
      name: "Aug 23",
      pending: 7600,
      completed: 9800,
      amt: 2290,
    },
    {
      name: "Aug 24",
      pending: 2780,
      completed: 3908,
      amt: 2000,
    },
    {
      name: "Aug 25",
      pending: 5600,
      completed: 2800,
      amt: 2181,
    },
    {
      name: "Aug 26",
      pending: 2390,
      completed: 3800,
      amt: 2500,
    },
    {
      name: "Aug 27",
      pending: 3490,
      completed: 4300,
      amt: 2100,
    },
  ];
  console.log("data", data);
  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active: boolean;
    payload: any;
    label: string;
  }) => {
    console.log("payload", payload);
    if (active && payload && payload.length) {
      return (
        <CustomTooltipContainer>
          <LabelContainer>
            <LabelDot bgColor={colors?.FLAMEOFPROMETHEUS} />
            <Label>{`${payload[0].name} : ${payload[0].value}`}</Label>
          </LabelContainer>
          <LabelContainer>
            <LabelDot bgColor={colors?.NOTYOCHEESE} />
            <Label>{`${payload[1].name} : ${payload[1].value}`}</Label>
          </LabelContainer>
        </CustomTooltipContainer>
      );
    }

    return null;
  };
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart
        width={500}
        height={600}
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 0,
          bottom: 5,
        }}
      >
        {/* <CartesianGrid strokeDasharray="1 3" /> */}
        <XAxis
          dataKey="name"
          axisLine={false}
          padding={{ left: 30, right: 30 }}
        />
        <YAxis yAxisId="left" hide />
        <YAxis yAxisId="left" hide />
        <Tooltip
          content={
            <CustomTooltip active={false} payload={undefined} label={""} />
          }
        />
        <Legend
          verticalAlign="top"
          align="left"
          iconType="circle"
          wrapperStyle={{ left: 0, top: "-20px", textTransform: "uppercase" }}
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="completed"
          stroke={colors.FLAMEOFPROMETHEUS}
          activeDot={{ r: 10 }}
          strokeWidth={3}
          dot={{ r: 5 }}
        />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="pending"
          stroke={colors.NOTYOCHEESE}
          activeDot={{ r: 10 }}
          strokeWidth={3}
          dot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default Graph;

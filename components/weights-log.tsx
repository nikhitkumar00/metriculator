import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getWeights } from "@/db/db";

const WeightsLogTable = async () => {
  const weights = await getWeights();
  if (!weights.length) return <p>No weight data available</p>;

  // Precompute BMI and differences
  const height = 1.76; // Assuming height is constant
  const processedWeights = weights.map((data, index, arr) => ({
    id: data.id,
    date: data.date.split(" ")[0],
    weight: data.weight,
    bmi: (data.weight / (height * height)).toFixed(2),
    diff: index === arr.length - 1 ? "-" : (data.weight - arr[index + 1].weight).toFixed(1),
  }));

  const totalLoss = (weights[0].weight - weights[weights.length - 1].weight).toFixed(1);

  return (
    <Table className="flex-1">
      <TableHeader>
        <TableRow>
          <TableHead className="w-96">Date</TableHead>
          <TableHead className="w-96">Weight</TableHead>
          <TableHead className="w-96">BMI</TableHead>
          <TableHead className="w-96">Diff</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {processedWeights.map(({ id, date, weight, bmi, diff }) => (
          <TableRow key={id}>
            <TableCell className="font-medium">{date}</TableCell>
            <TableCell>{weight} kg</TableCell>
            <TableCell>{bmi}</TableCell>
            <TableCell>{diff} kg</TableCell>
            <TableCell className="text-right font-semibold">
              {(diff as unknown as number) < 0 ? <span className="text-red-500">Loss</span> : <span className="text-green-500">Gain</span>}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={4}>Total loss</TableCell>
          <TableCell className="text-right">{totalLoss} kg</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

export default WeightsLogTable;

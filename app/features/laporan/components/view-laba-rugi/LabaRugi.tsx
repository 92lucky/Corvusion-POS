
import ProfitSummary from "./ProfitSummary"
import ProfitChart from "./ProfitChart"
import ProfitDetails from "./ProfitDetails"

type Props = {
  report: {
    omzet: number
    discount: number
    tax: number
    netSales: number
    hpp: number
    grossProfit: number
    monthlyData: {
      month: string
      netSales: number
      grossProfit: number
    }[]
  }
}

export default function LabaRugi({ report }: Props) {
  return (
    <div className="space-y-5">
      <ProfitSummary
        omzet={report.omzet}
        netSales={report.netSales}
        hpp={report.hpp}
        grossProfit={report.grossProfit}
      />

      <ProfitChart
        data={report.monthlyData}
        netSales={report.netSales}
        hpp={report.hpp}
        grossProfit={report.grossProfit}
      />

      <ProfitDetails
        omzet={report.omzet}
        discount={report.discount}
        netSales={report.netSales}
        hpp={report.hpp}
        tax={report.tax}
        grossProfit={report.grossProfit}
      />
    </div>
  )
}

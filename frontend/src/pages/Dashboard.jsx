import React, { useEffect, useState } from "react";
import { LuWalletMinimal, LuTrendingUp, LuTrendingDown } from "react-icons/lu";
import DashboardLayout from "../components/DashboardLayout";
import InfoCard from "../components/InfoCard";
import FinanceOverviewChart from "../components/FinanceOverviewChart";
import BarChartComponent from "../components/BarChartComponent";
import TransactionItem from "../components/TransactionItem";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.GET_DATA);
      setData(response.data);
    } catch (err) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-sm text-ink/50 font-display italic">Opening the ledger...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <InfoCard
          icon={<LuWalletMinimal />}
          label="Total Balance"
          value={data?.totalBalance || 0}
          color="#15213B"
          delay={0}
        />
        <InfoCard
          icon={<LuTrendingUp />}
          label="Total Income"
          value={data?.totalIncome || 0}
          color="#2F6B47"
          delay={80}
        />
        <InfoCard
          icon={<LuTrendingDown />}
          label="Total Expenses"
          value={data?.totalExpense || 0}
          color="#A83D2C"
          delay={160}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <FinanceOverviewChart
          totalBalance={data?.totalBalance || 0}
          totalIncome={data?.totalIncome || 0}
          totalExpense={data?.totalExpense || 0}
        />
        <BarChartComponent
          data={data?.last30DaysExpense?.transactions || []}
          dataKey="amount"
          title="Last 30 Days Expenses"
          color="#A83D2C"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BarChartComponent
          data={data?.last60DaysIncome?.transactions || []}
          dataKey="amount"
          title="Last 60 Days Income"
          color="#2F6B47"
        />

        <div className="lift-card paper-grain rise-in bg-white rounded-xl p-5 border border-ink/10 shadow-sm">
          <h5 className="font-display text-lg font-semibold text-ink mb-3">
            Recent Entries
          </h5>
          <div className="flex flex-col divide-y divide-ink/5">
            {(data?.recentTransactions || []).length === 0 && (
              <p className="text-sm text-ink/40 py-4 italic font-display">
                No entries in the ledger yet.
              </p>
            )}
            {(data?.recentTransactions || []).map((item) => (
              <TransactionItem key={item._id} item={item} type={item.type} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;

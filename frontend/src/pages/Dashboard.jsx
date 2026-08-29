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
        <p className="text-sm text-gray-500">Loading dashboard...</p>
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
          color="#875cf5"
        />
        <InfoCard
          icon={<LuTrendingUp />}
          label="Total Income"
          value={data?.totalIncome || 0}
          color="#16a34a"
        />
        <InfoCard
          icon={<LuTrendingDown />}
          label="Total Expenses"
          value={data?.totalExpense || 0}
          color="#dc2626"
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
          color="#fa2c37"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BarChartComponent
          data={data?.last60DaysIncome?.transactions || []}
          dataKey="amount"
          title="Last 60 Days Income"
          color="#16a34a"
        />

        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <h5 className="text-base font-semibold text-gray-800 mb-3">
            Recent Transactions
          </h5>
          <div className="flex flex-col divide-y divide-gray-100">
            {(data?.recentTransactions || []).length === 0 && (
              <p className="text-sm text-gray-400 py-4">No transactions yet</p>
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

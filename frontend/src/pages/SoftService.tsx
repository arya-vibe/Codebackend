import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Tabs from "../components/Tabs";
import Service from "../tabs/Service";
import Checklist from "../tabs/Checklist";
import Task from "../tabs/Task";
import Navbar from "../components/Navbar";
import StocksMain from "../tabs/stocks/StocksMain";
import ServiceGroups from "../tabs/ServiceGroups";

type TabType = "Service" | "Checklist" | "Task" | "StockItems" | "ServiceGroups";

const SoftService = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<TabType>("ServiceGroups");

  const tabLabels: TabType[] = [
    "ServiceGroups",
    "Service",
    "Checklist",
    "Task",
    "StockItems",
  ];
  const tabItems = tabLabels.map((label) => ({ label, key: label }));

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tabParam = searchParams.get("tab");
    if (tabParam && tabLabels.includes(tabParam as TabType)) {
      setActiveTab(tabParam as TabType);
    }
  }, [location.search]);

  const handleTabChange = (key: string | number) => {
    if (typeof key === "string" && tabLabels.includes(key as TabType)) {
      setActiveTab(key as TabType);
    }
  };

  const renderTabComponent = (tab: string | number) => {
    switch (tab as TabType) {
      case "Service":
        return <Service  />;
      case "Checklist":
        return <Checklist />;
      case "Task":
        return <Task />;
      case "StockItems":
        return <StocksMain />;
      case "ServiceGroups":
        return <ServiceGroups />;
      default:
        return <div>No content available for {tab}</div>;
    }
  };

  return (
    <div className="w-382 ml-[-156px] mt-[-32px]">
      <div
        style={{ fontFamily: "'PT Sans', sans-serif", color: "gray" }}
      >
        <Navbar />
        <div className="flex-1 px-4 py-2 mt-10">
          <Tabs
            tabs={tabItems}
            activeTab={activeTab}
            onTabChange={handleTabChange}
            renderContent={renderTabComponent}
            orientation="horizontal"
          />
        </div>
      </div>
    </div>
  );
};

export default SoftService;

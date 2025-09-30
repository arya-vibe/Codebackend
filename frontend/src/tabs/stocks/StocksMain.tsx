import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Tabs from "../../components/Tabs";
import Navbar from "../../components/Navbar";

// Import tab components (create these in ../tabs/)
import Masters from "./Masters";
import StocksTab from "./StocksTab";
import GRN from "./Grn";
import GDN from "./Gdn";

type TabType = "Masters" | "StocksTab" | "GRN" | "GDN";

const StocksMain = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<TabType>("Masters");

  const tabLabels: TabType[] = ["Masters", "StocksTab", "GRN", "GDN"];

  const tabItems = tabLabels.map((label) => ({
    label,
    key: label,
  }));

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
    } else {
      console.warn("Invalid tab key:", key);
    }
  };

  const renderTabComponent = (tab: string | number) => {
    if (typeof tab !== "string" || !tabLabels.includes(tab as TabType)) {
      return <div>No content available for {tab}</div>;
    }

    switch (tab as TabType) {
      case "Masters":
        return <Masters />;
      case "StocksTab":
        return <StocksTab />;
      case "GRN":
        return <GRN />;
      case "GDN":
        return <GDN />;
      default:
        return <div>No content available for {tab}</div>;
    }
  };

  return (
    <div className="w-382 ml-[-27px] mt-[-32px]">
      <div style={{ fontFamily: "'PT Sans', sans-serif", color: "gray" }}>
        {/* <Navbar /> */}
        <div className="flex-1 px-4 py-2 mt-5">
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

export default StocksMain;
